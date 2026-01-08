
export const rainfallData = [
    { year: 2005, rainfall: 1305, swMonsoon: 420, neMonsoon: 780, category: "Excess" },
    { year: 2006, rainfall: 980, swMonsoon: 310, neMonsoon: 540, category: "Normal" },
    { year: 2007, rainfall: 1050, swMonsoon: 350, neMonsoon: 590, category: "Normal" },
    { year: 2008, rainfall: 1150, swMonsoon: 390, neMonsoon: 650, category: "Excess" },
    { year: 2009, rainfall: 920, swMonsoon: 290, neMonsoon: 510, category: "Deficit" },
    { year: 2010, rainfall: 1100, swMonsoon: 380, neMonsoon: 620, category: "Excess" },
    { year: 2011, rainfall: 990, swMonsoon: 320, neMonsoon: 560, category: "Normal" },
    { year: 2012, rainfall: 850, swMonsoon: 250, neMonsoon: 480, category: "Severe Deficit" },
    { year: 2013, rainfall: 940, swMonsoon: 290, neMonsoon: 530, category: "Deficit" },
    { year: 2014, rainfall: 1020, swMonsoon: 330, neMonsoon: 580, category: "Normal" },
    { year: 2015, rainfall: 1450, swMonsoon: 410, neMonsoon: 950, category: "Flood Year" }, // Historic Chennai floods
    { year: 2016, rainfall: 650, swMonsoon: 200, neMonsoon: 350, category: "Drought" }, // Vardah cyclone year but low rain overall
    { year: 2017, rainfall: 980, swMonsoon: 340, neMonsoon: 520, category: "Normal" },
    { year: 2018, rainfall: 890, swMonsoon: 300, neMonsoon: 490, category: "Deficit" },
    { year: 2019, rainfall: 960, swMonsoon: 330, neMonsoon: 510, category: "Normal" },
    { year: 2020, rainfall: 1120, swMonsoon: 400, neMonsoon: 610, category: "Excess" },
    { year: 2021, rainfall: 1380, swMonsoon: 450, neMonsoon: 810, category: "Excess" },
    { year: 2022, rainfall: 1080, swMonsoon: 380, neMonsoon: 590, category: "Normal" },
    { year: 2023, rainfall: 1150, swMonsoon: 390, neMonsoon: 680, category: "Excess" }, // Michaung
    { year: 2024, rainfall: 1010, swMonsoon: 340, neMonsoon: 560, category: "Normal" },
    { year: 2025, rainfall: 1210, swMonsoon: 410, neMonsoon: 700, category: "Excess" },
];

export const monsoonStats = {
    sw: { name: "South-West Monsoon", period: "June - Sept", avg: 340, color: "#3b82f6" },
    ne: { name: "North-East Monsoon", period: "Oct - Dec", avg: 580, color: "#0ea5e9" }
};
