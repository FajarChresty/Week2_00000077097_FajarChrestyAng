import { Image, ScrollView, StyleSheet, Text, View } from "react-native";

export default function HomeScreen() {
  return (
    <ScrollView style={styles.container}>
      <View style={styles.card}>
        <Image
          source={require("../../assets/images/abcd.jpg")}
          style={styles.photo}
        />
        <Text style={styles.name}>Kucing abcd</Text>
        <Text style={styles.sub}>000000071097</Text>
      </View>

      <View style={styles.card}>
        <Image
          source={require("../../assets/images/bengek.png")}
          style={styles.photo}
        />
        <Text style={styles.name}>Kucing Bengek</Text>
        <Text style={styles.sub}>00000005034</Text>
      </View>

      <View style={styles.card}>
        <Image
          source={require("../../assets/images/kuna.jpg")}
          style={styles.photo}
        />
        <Text style={styles.name}>Kucing China</Text>
        <Text style={styles.sub}>Chinano1@haiya.com</Text>
      </View>

      <View style={styles.card}>
        <Image
          source={require("../../assets/images/warcat.jpg")}
          style={styles.photo}
        />
        <Text style={styles.name}>Kucing Perang</Text>
        <Text style={styles.sub}>Warcat@tabby.com</Text>
      </View>

      <View style={styles.card}>
        <Image
          source={require("../../assets/images/kufield.jpg")}
          style={styles.photo}
        />
        <Text style={styles.name}>Kucing Pabrik</Text>
        <Text style={styles.sub}>KuFielda@Endfield.com</Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    paddingTop: 20,
  },
  card: {
    alignItems: "center",
    marginBottom: 30,
  },
  photo: {
    width: 190,
    height: 190,
    borderRadius: 50,
    marginBottom: 10,
  },
  name: {
    fontSize: 18,
    fontWeight: "bold",
  },
  sub: {
    fontSize: 14,
    color: "gray",
  },
});
