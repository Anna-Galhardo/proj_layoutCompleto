import { View, Text } from "react-native";
import styles from "../css/homeStyle";

export default function Perfil() {
  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Seu perfil</Text>
      <Text style={styles.texto}></Text>
    </View>
  );
}