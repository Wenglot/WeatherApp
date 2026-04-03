import React, { useState } from "react";
import {
  ImageBackground,
  ScrollView,
  StyleSheet,
  Text,
  View,
  Image,
  TextInput,
  TouchableOpacity,
  ActivityIndicator,
} from "react-native";

export default function Index() {
  const backgroundImage = require("../assets/images/background.jpg");
  const sunImage = require("../assets/images/sun.png");

  const api = {
    key: "0f2764e11d22ac50828708459ab47aa8",
    base: "https://api.openweathermap.org/data/2.5/weather",
  };

  const [search, setSearch] = useState("");
  const [weather, setWeather] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const searchPressed = () => {
    const cityName = search.trim();
    if (!cityName) {
      setError("Wpisz nazwę miasta");
      return;
    }

    setLoading(true);
    setError("");
    setWeather(null);

    const url = `${api.base}?q=${encodeURIComponent(cityName)}&units=metric&appid=${api.key}&lang=pl`;

    console.log("Wysyłam zapytanie:", url); 

    fetch(url)
      .then((res) => res.json())
      .then((result) => {
        console.log("Odpowiedź z API:", result); 

        if (result.cod === 200) {
          setWeather(result);
          setError("");
        } else {
          setError(
            `Błąd: ${result.message || "Miasto nie znalezione"} (kod: ${result.cod})`,
          );
        }
      })
      .catch((err) => {
        console.error("Błąd fetch:", err);
        setError("Błąd połączenia z internetem lub serwerem");
      })
      .finally(() => {
        setLoading(false);
      });
  };
  return (
    <ImageBackground source={backgroundImage} style={styles.background}>
      <View style={styles.container}>
        <Image source={sunImage} style={styles.sun} resizeMode="contain" />

        <Text style={styles.title}>Weather</Text>

        <View style={styles.inputContainer}>
          <TextInput
            style={styles.input}
            placeholder="Enter city name..."
            placeholderTextColor="#aaa"
            value={search}
            onChangeText={setSearch}
            onSubmitEditing={searchPressed}
            returnKeyType="search"
          />
          <TouchableOpacity style={styles.button} onPress={searchPressed}>
            <Text style={styles.buttonText}>Go</Text>
          </TouchableOpacity>
        </View>

        {loading && (
          <ActivityIndicator
            size="large"
            color="#fff"
            style={{ marginTop: 20 }}
          />
        )}

        {error ? (
          <Text style={styles.errorText}>{error}</Text>
        ) : weather ? (
          <View style={styles.weatherInfo}>
            <Text style={styles.location}>
              {weather.name}, {weather.sys.country}
            </Text>

            <Text style={styles.temperature}>
              {Math.round(weather.main.temp)}°C
            </Text>

            <Text style={styles.details}>
              Odczuwalna: {Math.round(weather.main.feels_like)}°C
            </Text>
            <Text style={styles.details}>
              Wilgotność: {weather.main.humidity}%
            </Text>
            <Text style={styles.details}>Wiatr: {weather.wind.speed} m/s</Text>
          </View>
        ) : (
          <Text style={styles.hint}>Search for a city to see the weather</Text>
        )}
      </View>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  background: {
    flex: 1,
    width: "100%",
    height: "100%",
  },
  container: {
    flex: 1,
    backgroundColor: "rgba(0, 0, 0, 0.85)",
    width: "88%",
    alignSelf: "center",
    marginTop: 80,
    marginBottom: 40,
    borderRadius: 35,
    padding: 20,
    alignItems: "center",
  },
  sun: {
    width: 160,
    height: 160,
    marginTop: 20,
  },
  title: {
    color: "white",
    fontSize: 64,
    fontWeight: "bold",
    textAlign: "center",
    marginVertical: 10,
    textShadowColor: "rgba(0,0,0,0.8)",
    textShadowOffset: { width: 2, height: 2 },
    textShadowRadius: 15,
  },
  inputContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 10,
    width: "100%",
    gap: 10,
  },
  input: {
    flex: 1,
    padding: 12,
    borderColor: "white",
    borderWidth: 2,
    borderRadius: 20,
    color: "white",
    fontSize: 16,
    backgroundColor: "rgba(255,255,255,0.1)",
  },
  button: {
    width: 60,
    height: 55,
    backgroundColor: "#fff",
    borderRadius: 18,
    justifyContent: "center",
    alignItems: "center",
  },
  buttonText: {
    color: "black",
    fontWeight: "bold",
    fontSize: 22,
  },
  weatherInfo: {
    marginTop: 30,
    alignItems: "center",
    width: "100%",
  },
  location: {
    color: "white",
    fontSize: 28,
    fontWeight: "600",
    marginBottom: 10,
  },
  temperature: {
    color: "white",
    fontSize: 72,
    fontWeight: "bold",
    marginVertical: 10,
  },
  description: {
    color: "#ddd",
    fontSize: 22,
    textTransform: "capitalize",
    marginBottom: 20,
  },
  details: {
    color: "#ccc",
    fontSize: 18,
    marginVertical: 4,
  },
  hint: {
    color: "#888",
    fontSize: 18,
    marginTop: 50,
    textAlign: "center",
  },
  errorText: {
    color: "#ff6666",
    fontSize: 18,
    marginTop: 30,
    textAlign: "center",
  },
});
