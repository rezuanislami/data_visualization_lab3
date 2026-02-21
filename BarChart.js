class BarChart {

    #scaleX;
    #scaleY;

    constructor(container, width, height, margin){

        this.width = width;
        this.height = height;
        this.margin = margin;

        this.svg = d3.select(container)
            .append("svg")
            .attr("width", width)
            .attr("height", height);

        this.chart = this.svg.append("g")
            .attr("transform",
                `translate(${margin[2]},${margin[0]})`
            );

        this.axisX = this.svg.append("g")
            .attr("transform",
                `translate(${margin[2]},${height - margin[1]})`
            );

        this.axisY = this.svg.append("g")
            .attr("transform",
                `translate(${margin[2]},${margin[0]})`
            );
    }

    #updateScales(){

        let chartWidth =
            this.width - this.margin[2] - this.margin[3];

        let chartHeight =
            this.height - this.margin[0] - this.margin[1];

        this.#scaleX = d3.scaleBand()
            .domain(this.data.map(d => d.category))
            .range([0, chartWidth])
            .padding(0.2);

        this.#scaleY = d3.scaleLinear()
            .domain([0, d3.max(this.data, d => d.value)])
            .range([chartHeight, 0])
            .nice();
    }

    render(data){

        this.data = data;

        this.#updateScales();

        let chartHeight =
            this.height - this.margin[0] - this.margin[1];

        let xAxis = d3.axisBottom(this.#scaleX);
        let yAxis = d3.axisLeft(this.#scaleY).ticks(5);

        this.axisX.call(xAxis);
        this.axisY.call(yAxis);

        this.chart.selectAll("rect")
            .data(this.data)
            .join("rect")
            .attr("x", d => this.#scaleX(d.category))
            .attr("y", d => this.#scaleY(d.value))
            .attr("width", this.#scaleX.bandwidth())
            .attr("height",
                d => chartHeight - this.#scaleY(d.value)
            )
            .attr("fill", "#16a34a")
            .attr("opacity", 0.85)
            .on("mouseover", function(){
                d3.select(this)
                    .attr("opacity", 1)
                    .attr("stroke", "#111")
                    .attr("stroke-width", 2);
            })
            .on("mouseout", function(){
                d3.select(this)
                    .attr("opacity", 0.85)
                    .attr("stroke", "none");
            });
    }
}