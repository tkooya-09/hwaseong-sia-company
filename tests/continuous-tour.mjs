import assert from 'node:assert/strict';
import {RoadNetwork} from '../src/road-network.js';
import {DongtanCar} from '../src/dongtan-car.js';

// A two-way spur returns to a junction with an outgoing one-way trap.
// The trap contains a two-way road, so counting outgoing links is insufficient.
const points=[[127,37],[127,37.001],[127,37.002],[127,37.003],[127.001,37],[127.001,37.001]];
const roads=new RoadNetwork({points,ways:[[0,[0,1]],[1,[1,2]],[0,[2,3]],[1,[0,4,5,0]]]});
const car=new DongtanCar(points[0],null,roads);
car.continuousTour=true;
assert(car.beginTour());
assert.equal(car.tourExit(roads.outgoing[1].filter(o=>o.next!==0),0),null);
for(let i=0;i<10000;i++){
  car.pedals(.05,0,true,false,false,false,false);
  assert(!car.blocked&&!car.tourRelocated);
  assert(![2,3].includes(car.position.edge.b));
}
assert(car.distance>1000);
assert(car.visits.size>=4);

// A one-way feeder can still enter a larger connected loop.
const entry=new RoadNetwork({points,ways:[[1,[0,1,2,5,1]]]});
const driver=new DongtanCar(points[0],null,entry);
driver.continuousTour=true;
assert(driver.beginTour());
assert.equal(driver.tourExit(entry.outgoing[0],0).next,1);
console.log('Continuous patrol returns from spurs and accepts inbound feeders');

// A disconnected one-way start with no return route still reaches its legal end.
const spur=new RoadNetwork({points,ways:[[1,[0,1,2,3]]]});
const isolated=new DongtanCar(points[0],null,spur);
isolated.continuousTour=true;
assert(isolated.beginTour());
for(let i=0;i<2000&&!isolated.blocked;i++)isolated.pedals(.05,0,true,false,false,false,false);
assert(isolated.blocked&&isolated.distance>300&&!isolated.tourRelocated);
