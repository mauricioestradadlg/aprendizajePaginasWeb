function Food() {

    const comida1 = "Pasta";
    const comida2 = "Pizza";

    return(
        <ul>
            <li>Lasaña</li>
            <li>{comida1}</li>
            <li>{comida1.toUpperCase()}</li>
        </ul>
    );
}

export default Food