class BubbleChart {

    #scaleX;
    #scaleY;
    #scaleR;

    constructor(container, width, height, margin){

        this.width = width;
        this.height = height;
        this.margin = margin;

        this.svg = d3.select(container)
            .append("svg")
            .attr("width", width)
            .attr("height", height);

        // Chart drawing area
        this.chart = this.svg.append("g")
            .attr("transform",
                `translate(${margin[2]},${margin[0]})`
            );

        // Axis containers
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

        this.#scaleX = d3.scaleLinear()
            .domain([0, d3.max(this.data, d => d.x)])
            .range([0, chartWidth])
            .nice();

        this.#scaleY = d3.scaleLinear()
            .domain([0, d3.max(this.data, d => d.y)])
            .range([chartHeight, 0])
            .nice();

        this.#scaleR = d3.scaleSqrt()
            .domain([0, d3.max(this.data, d => d.r)])
            .range([5, 35]);
    }

    render(data){

        this.data = data;

        this.#updateScales();

        let chartHeight =
            this.height - this.margin[0] - this.margin[1];

        // Axes
        let xAxis = d3.axisBottom(this.#scaleX).ticks(5);
        let yAxis = d3.axisLeft(this.#scaleY).ticks(5);

        this.axisX.call(xAxis);
        this.axisY.call(yAxis);

        // Bubbles
        this.chart.selectAll("circle")
            .data(this.data)
            .join("circle")
            .attr("cx", d => this.#scaleX(d.x))
            .attr("cy", d => this.#scaleY(d.y))
            .attr("r",  d => this.#scaleR(d.r))
            .attr("fill", "#4f46e5")
            .attr("opacity", 0.8)
            .attr("transition", "0.3s")
            .on("mouseover", function(){
                d3.select(this)
                    .attr("opacity", 1)
                    .attr("stroke", "#111")
                    .attr("stroke-width", 2);
            })
            .on("mouseout", function(){
                d3.select(this)
                    .attr("opacity", 0.8)
                    .attr("stroke", "none");
            });
    }
}