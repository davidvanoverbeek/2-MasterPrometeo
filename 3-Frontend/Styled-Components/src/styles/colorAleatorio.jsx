const coloresPastel = [
    "#FFB7B2",
    "#FFDAC1",
    "#E2F0CB",
    "#B5EAD7",
    "#C7CEEA",
    "#FF9AA2"
]

const colorAleatorio = () => {
    return coloresPastel[Math.floor(Math.random() * coloresPastel.length)];
};

export default colorAleatorio;