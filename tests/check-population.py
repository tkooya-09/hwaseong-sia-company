"""Run from repo root with Python + openpyxl and Node.
Pass a directory of 6.xlsx ... 11.xlsx (2026 화성시 만 1세 단위 인구 현황,
monthly links in twin.js). Reads only local, aggregate data.
"""
import json
from pathlib import Path
import subprocess
import sys

import openpyxl

series, stats, districts = json.loads(subprocess.check_output([
    'node', '--input-type=module', '-e', """
    import {series} from './series.js'
    import {stats,towns,districtNames,districtIndex} from './civic-towns.js'
    console.log(JSON.stringify([series,stats,Object.fromEntries(
      towns.map(t=>[t,districtNames[districtIndex(t)]])
    )]))
    """
]))
assert len(stats) == 29 and stats.keys() == series.keys()


def counts(rows, col):
    values = [int(str(row[col]).replace(',', '')) for row in rows[7:343:3]]
    assert len(values) == 112 and sum(values[1:]) == values[0]
    return values


def totals(columns):
    return list(map(sum, zip(*columns)))


for month in range(6, 12):
    book = openpyxl.load_workbook(Path(sys.argv[1]) / f'{month}.xlsx',
                                  read_only=True, data_only=True)
    city, *sheets = book.worksheets
    top = list(city.values)
    seen, groups = set(), []
    for sheet in sheets:
        rows = list(sheet.values)
        if rows[3][1] and '통계년월' in rows[3][1]:  # October, 만세구
            rows.insert(0, ())
        assert f'2026년 {month:02d}월' in rows[4][1]
        local = []
        for col in range(6, len(rows[5]), 3):
            town = rows[5][col].strip()
            assert town not in seen and districts[town] == sheet.title, town
            seen.add(town)
            data = counts(rows, col)
            local.append(data)
            ages = data[1:]
            actual = [sum(ages[20:65]), sum(ages[65:]), sum(ages[6:15]), data[0]]
            assert actual == series[town][month-6], (month, town, actual)
            if month == 11:
                edges = [0, 6, 15, 20, 30, 40, 50, 60, 65, 111]
                assert [sum(ages[a:b]) for a,b in zip(edges, edges[1:])] == stats[town][1:], town
        district = totals(local)
        assert district == counts(rows, 3), (month, sheet.title)
        groups.append(district)
    assert seen == stats.keys() and totals(groups) == counts(top, 3), month
    print(month, [g[0] for g in groups], totals(groups)[0])
    book.close()
