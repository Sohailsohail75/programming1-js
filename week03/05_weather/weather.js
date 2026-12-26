function weatherConditions(temperature, humidity) {

    let tempInvalid = temperature < -100 || temperature > 100;
    let humidInvalid = humidity < 0 || humidity > 100;

    if (tempInvalid && humidInvalid) {
        return "Unable to provide information on weather conditions";
    } else if (tempInvalid) {
        return "Unable to provide conditions for temperature";
    } else if (humidInvalid) {
        return "Unable to provide conditions for humidity";
    }

    
    let tempText = "";
    if (temperature <= -5) {
        tempText = "It is very cold";
    } else if (temperature <= 8) {
        tempText = "It is quite cold";
    } else if (temperature <= 18) {
        tempText = "It is warm";
    } else if (temperature <= 25) {
        tempText = "It is quite warm";
    } else if (temperature <= 34) {
        tempText = "It is hot";
    } else {
        tempText = "It is very hot";
    }

    
    let humidText = "";
    if (humidity <= 20) {
        humidText = "and the air is dry";
    } else if (humidity <= 60) {
        humidText = "and the air is normal";
    } else {
        humidText = "and the air is very damp";
    }

    
    return tempText + " " + humidText;
}

module.exports = weatherConditions;

