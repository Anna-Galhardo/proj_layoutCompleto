import { View, Text } from "react-native";
import styles from "../css/homeStyle";

export default function Perfil() {
  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Chat</Text>
      <Text style={styles.texto}>Como posso te ajudar hoje?</Text>
    </View>
  );
}