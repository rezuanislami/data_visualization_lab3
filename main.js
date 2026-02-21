let data = [
    {x: 10, y: 30, r: 5},
    {x: 40, y: 80, r: 20},
    {x: 70, y: 50, r: 15},
    {x: 90, y: 100, r: 25},
    {x: 55, y: 60, r: 18},
    {x: 20, y: 40, r: 10}
];

let barData = [
    {category: "A", value: 30},
    {category: "B", value: 80},
    {category: "C", value: 45},
    {category: "D", value: 60},
    {category: "E", value: 20}
];

// 👇 IMPORTANT — IDs must match HTML

let bubbleChart = new BubbleChart(
    "#bubble",
    700,
    450,
    [50, 50, 70, 50]
);

let barChart = new BarChart(
    "#bar",
    700,
    450,
    [50, 50, 70, 50]
);

let pieChart = new PieChart(
    "#pie",
    500,
    500,
    [50, 50, 50, 50]
);

bubbleChart.render(data);
barChart.render(barData);
pieChart.render(barData);