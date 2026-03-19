import { AntDesign, Ionicons, Octicons } from "@expo/vector-icons";
import { Tabs } from "expo-router";

export default function TabsLayout() {
  return (
    <Tabs screenOptions={{ 
        tabBarStyle:{
          backgroundColor: "#1e293b",
          height:100,
        },
         tabBarLabelStyle:{
          fontSize: 14,
          fontWeight: 'bold',
        },
        headerShown: true,
        tabBarActiveTintColor: '#3b82f6', // Cor da aba selecionada (Azul)
        tabBarInactiveTintColor: '#9ca3af', // Cor da aba inativa (Cinza)
        }}>
      <Tabs.Screen
        name="index"
        options={{ 
            title: "Bem-vindo",
            tabBarIcon: ({ color }) => <AntDesign name="coffee" size={24} color={color} />,
            tabBarBadge:10,
         }}
      />
       <Tabs.Screen
        name="chat"
        options={{ 
            title: "Chat-GPT", 
            tabBarIcon: ({ color }) => <AntDesign name="open-ai" size={24} color={color} />
            
        }}
        />
      <Tabs.Screen
        name="perfil"
        options={{ 
            title: "perfil", 
            tabBarIcon: ({ color }) => <Octicons name="feed-person" size={24} color={color} />
            
        }}
      />
    </Tabs>
  );
}