// Simulation exclusions only. Do not change manual driving or real-world map data.
// Removing overlapping roads leaves two isolated driveway spans near Hwasan.
const overlaps=new Set(['120350:120352','120352:120353','120350:120351','120353:120351','4019:120350','81956:81861','119694:119695','119695:119696'])
export function guardTour(network){
 if(network.points.length!==140760||network.edges.length!==148251)return
 network.tourExcluded??=new Set()
 for(const edge of network.edges)if(overlaps.has(edge.a+':'+edge.b))network.tourExcluded.add(edge)
}
