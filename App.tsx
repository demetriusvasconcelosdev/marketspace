import React, { useState, useEffect, useRef } from "react";
import {
  Text,
  View,
  ScrollView,
  TextInput,
  Button,
  Alert,
  Animated,
  Linking,
  Pressable,
  Image,
} from "react-native";
import { useList } from "./useList";

const parse = (s: string) => Math.round(100 * Number(s.replace(",", ".")));
const cash = (cents: number) => "R$ " + (cents / 100).toFixed(2);
const Title = ({ children }: React.PropsWithChildren) => (
  <Text style={{ fontSize: 21, fontWeight: "700", color: "#1b343a" }}>
    {children}
  </Text>
);
const Card = ({ children }: React.PropsWithChildren) => (
  <View
    style={{ padding: 18, gap: 12, borderRadius: 20, backgroundColor: "white" }}
  >
    {children}
  </View>
);
const Field = (p: React.ComponentProps<typeof TextInput>) => (
  <TextInput
    {...p}
    placeholderTextColor="#66737c"
    style={{
      padding: 16,
      backgroundColor: "white",
      color: "#182f38",
      borderRadius: 12,
      fontSize: 17,
    }}
  />
);
const Action = (p: React.ComponentProps<typeof Button>) => (
  <Button {...p} color="#21634b" />
);
export default function App() {
  const [items, set] = useList<{
    name: string;
    image: string;
    cents: number;
    active: boolean;
  }>();
  const [name, write] = useState(""),
    [image, url] = useState(""),
    [price, amount] = useState(""),
    [query, search] = useState(""),
    [mine, mode] = useState(false);

  return (
    <ScrollView
      style={{ backgroundColor: "#ecf3f0" }}
      contentContainerStyle={{ padding: 22, paddingVertical: 68, gap: 14 }}
      keyboardShouldPersistTaps="handled"
    >
      <Text style={{ fontSize: 34, fontWeight: "900", color: "#215842" }}>
        Marketspace
      </Text>
      <Field
        value={query}
        onChangeText={search}
        placeholder="Pesquisar anúncios"
      />
      <Action
        title={mine ? "Ver ofertas" : "Gerenciar anúncios"}
        onPress={() => mode(!mine)}
      />
      {mine && (
        <Card>
          <Field value={name} onChangeText={write} placeholder="Produto" />
          <Field value={image} onChangeText={url} placeholder="Imagem HTTPS" />
          <Field value={price} onChangeText={amount} placeholder="Preço" />
          <Action
            title="Publicar"
            onPress={() => {
              if (name && image.startsWith("https://") && parse(price) > 0) {
                set([
                  ...items,
                  { name, image, cents: parse(price), active: true },
                ]);
                write("");
                url("");
                amount("");
              }
            }}
          />
        </Card>
      )}
      {items
        .filter(
          (x) =>
            (mine || x.active) &&
            x.name.toLowerCase().includes(query.toLowerCase()),
        )
        .map((x, i) => (
          <Card key={i}>
            <Image style={{ height: 180 }} source={{ uri: x.image }} />
            <Title>
              {x.name} • {cash(x.cents)}
            </Title>
            {mine && (
              <>
                <Action
                  title={x.active ? "Pausar" : "Ativar"}
                  onPress={() =>
                    set(
                      items.map((y) =>
                        y === x ? { ...x, active: !x.active } : y,
                      ),
                    )
                  }
                />
                <Action
                  title="Excluir"
                  onPress={() => set(items.filter((y) => y !== x))}
                />
              </>
            )}
          </Card>
        ))}
    </ScrollView>
  );
}
