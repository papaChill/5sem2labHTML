
function createPathStar() {
    const svg = d3.select("svg");
    const width = svg.attr("width");
    const height = svg.attr("height");
    let data = [];
    
    const R = 70;

    //дельтоида
    for (let t = 0; t <= Math.PI * 2 + 0.1; t += 0.1) {
        let x = width / 2 + R * (2 * Math.cos(t) + Math.cos(2 * t));
        let y = height / 2 + R * (2 * Math.sin(t) - Math.sin(2 * t));
        data.push({x: x, y: y});
        
    }
    return data;
}

const drawPath =() => {
	let dataPoints; 
    dataPoints = createPathStar(); 
    
	const line = d3.line()
		.x((d) => d.x)
		.y((d) => d.y);
    const svg = d3.select("svg")
	const path = svg.append('path')
		.attr('d', line(dataPoints))
		.attr('stroke', 'black')
		.attr('fill', 'none');
		
	return path;	
}

function translateAlong(path, sx1, sy1, sx2, sy2, r1, r2) {
    const length = path.getTotalLength();
    
    return function() {
        return function(t) {
            const {x, y} = path.getPointAtLength((1-t) * length);
            
            const curSX = Number(sx1)+Number(sx2-sx1)*t;;
            const curSY = Number(sy1)+Number(sy2-sy1)*t;
            const curR = Number(r1) + Number(r2 - r1) * t;

            return `translate(${x},${y}) scale(${curSX}, ${curSY}) rotate(${curR})`;
        }
    }
}