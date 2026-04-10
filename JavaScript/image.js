function drawSmile(svg) {
    let smile = svg.append("g")
        .style("stroke", "brown")
        .style("fill", "brown");
    smile.append("circle") 
        .attr("cx", 0)
        .attr("cy", 0)
        .attr("r", 50)
        .style("fill", "white");
    smile.append("circle") 
        .attr("cx", -8)
            .attr("cy", -5)
            .attr("r", 32)
            .style("fill", "#1a1a1a");
    smile.append("circle") 
        .attr("cx", -8)
            .attr("cy", -5)
            .attr("r", 29)
            .style("fill", "green");
    smile.append("circle") 
        .attr("cx", -11)
            .attr("cy", -10)
            .attr("r", 20)
            .style("fill", "black");
    
    const veins = [
        {x: 25, y: -20}, {x: 30, y: -15},
        {x: 35, y: 5}, {x: 40, y: 10},
        {x: 20, y: 30}, {x: 25, y: 35},
        {x: 0, y: 40}, {x: 5, y: 35}
    ];

    veins.forEach(v => {
        smile.append("rect")
            .attr("x", v.x)
            .attr("y", v.y)
            .attr("width", 5)
            .attr("height", 5)
            .style("fill", "#e74c3c")
            .style("stroke", "none");
    });

     return smile  
}   

