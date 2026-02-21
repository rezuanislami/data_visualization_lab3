class PieChart {

    constructor(container, width, height, margin){

        this.width = width;
        this.height = height;
        this.margin = margin;

        this.radius = Math.min(width, height) / 2 - 40;

        this.svg = d3.select(container)
            .append("svg")
            .attr("width", width)
            .attr("height", height)
            .append("g")
            .attr("transform",
                `translate(${width / 2}, ${height / 2})`
            );

        this.color = d3.scaleOrdinal(d3.schemeTableau10);
    }

    render(data){

        this.data = data;

        let pie = d3.pie()
            .value(d => d.value)
            .sort(null);

        let arc = d3.arc()
            .innerRadius(0)
            .outerRadius(this.radius);

        let arcs = this.svg
            .selectAll("path")
            .data(pie(this.data));

        arcs.join("path")
            .attr("fill", d => this.color(d.data.category))
            .transition()
            .duration(800)
            .attrTween("d", function(d) {
                let interpolate = d3.interpolate(
                    {startAngle: 0, endAngle: 0},
                    d
                );
                return function(t){
                    return arc(interpolate(t));
                };
            });

        this.svg.selectAll("path")
            .on("mouseover", function(){
                d3.select(this).attr("opacity", 0.7);
            })
            .on("mouseout", function(){
                d3.select(this).attr("opacity", 1);
            });
    }
}