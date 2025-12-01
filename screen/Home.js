import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TextInput,
  SafeAreaView,
  ActivityIndicator,
  StatusBar,
  Platform,
  KeyboardAvoidingView
} from "react-native";
import { useDispatch, useSelector } from "react-redux";
import { fetchPosts, addPost, clearMessages } from "../post/postSlice";
import CustomButton from "../components/CustomButton";
import Mensaje from "../components/Mensaje";

export default function Home() {
  const dispatch = useDispatch();
  const { items, status, errorFetch, errorPost, success } = useSelector(
    (state) => state.posts
  );

  const [mostrarFormulario, setMostrarFormulario] = useState(false);
  const [titulo, setTitulo] = useState("");
  const [descripcion, setDescripcion] = useState("");

  useEffect(() => {
    dispatch(fetchPosts());
  }, [dispatch]);

  useEffect(() => {
    if (success) {
      setMostrarFormulario(false);
      const timer = setTimeout(() => {
        dispatch(clearMessages());
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [success]);

  const guardarPublicacion = () => {
    if (!titulo.trim() || !descripcion.trim()) return;

    dispatch(
      addPost({
        title: titulo,
        body: descripcion,
        userId: 1,
      })
    );

    setTitulo("");
    setDescripcion("");
  };

  return (
    <View style={{ flex: 1 }}>
      <StatusBar backgroundColor="#7a0026" barStyle="light-content" />

      <SafeAreaView
        style={[
          styles.safe,
          Platform.OS === "android" ? { paddingTop: StatusBar.currentHeight } : {}
        ]}
      >
        <View style={styles.container}>
          
          <View style={styles.header}>
            <Text style={styles.headerText}>
              - APP GENERADOR DE PUBLICACIONES -
            </Text>
          </View>

          <KeyboardAvoidingView
            style={{ flex: 1 }}
            behavior={Platform.OS === "ios" ? "padding" : "height"}
          >
            <View style={styles.content}>
              <Text style={styles.title}>Listado de Publicaciones</Text>

              <View style={styles.box}>

                {status === "loading" && (
                  <>
                    <ActivityIndicator size="large" color="#7a0026" />
                    <Mensaje texto="Cargando publicaciones..." tipo="info" />
                  </>
                )}

                {status === "loadingPost" && (
                  <Mensaje texto="Subiendo publicación..." tipo="info" />
                )}

                {errorFetch && (
                  <Mensaje texto="Error al obtener publicaciones" tipo="error" />
                )}

                {errorPost && (
                  <Mensaje texto="Error al crear publicación" tipo="error" />
                )}

                {success && <Mensaje texto={success} tipo="success" />}

                {!mostrarFormulario && (
                  <>
                    {(status === "succeeded" || status === "succeededPost") && (
                      <ScrollView
                        showsVerticalScrollIndicator={true}
                        contentContainerStyle={{ paddingBottom: 10 }}
                      >
                        {items.map((p) => (
                          <View key={`${p.id}_${Math.random()}`} style={styles.card}>
                            <Text style={styles.cardTitle}>{p.title}</Text>
                            <Text style={styles.cardContent}>{p.body}</Text>
                          </View>
                        ))}
                      </ScrollView>
                    )}
                  </>
                )}

                {mostrarFormulario && (
                  <View>
                    <Text style={styles.subtitle}>Nueva publicación</Text>

                    <TextInput
                      style={styles.input}
                      placeholder="Título"
                      value={titulo}
                      onChangeText={setTitulo}
                    />

                    <TextInput
                      style={styles.input}
                      placeholder="Descripción"
                      value={descripcion}
                      onChangeText={setDescripcion}
                      multiline
                    />

                    <CustomButton
                      title={
                        status === "loadingPost"
                          ? "Publicando..."
                          : "Publicar"
                      }
                      color="#2E7D32"
                      onPress={guardarPublicacion}
                      disabled={status === "loadingPost"}
                    />

                    <View style={styles.closeButtonWrapper}>
                      <CustomButton
                        title="X"
                        color="#8b4e2e"
                        onPress={() => setMostrarFormulario(false)}
                      />
                    </View>
                  </View>
                )}
              </View>

              {!mostrarFormulario && (
                <CustomButton
                  title="Crear publicación"
                  color="#8b4e2e"
                  onPress={() => setMostrarFormulario(true)}
                />
              )}
            </View>
          </KeyboardAvoidingView>

          <View style={styles.footer}>
            
          </View>

        </View>
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: "#7a0026",
  },
  container: {
    flex: 1,
    backgroundColor: "#f0f0f0",
  },
  header: {
    width: "100%",
    backgroundColor: "#7a0026",
    paddingVertical: 18,
    justifyContent: "center",
    alignItems: "center",
  },
  headerText: {
    color: "white",
    fontSize: 18,
    fontWeight: "bold",
  },
  content: {
    flex: 1,
    alignItems: "center",
    paddingTop: 15,
    paddingBottom: 70,
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    marginBottom: 20,
  },
  subtitle: {
    fontSize: 20,
    fontWeight: "600",
    color: "#7a0026",
    marginVertical: 10,
    textAlign: "center",
    letterSpacing: 0.5,
  },
  box: {
    width: "90%",
    flex: 1,
    backgroundColor: "white",
    borderWidth: 3,
    borderColor: "#7a0026",
    borderRadius: 20,
    padding: 15,
    marginBottom: 20,
  },
  card: {
    backgroundColor: "#f9dcc4",
    borderRadius: 15,
    padding: 15,
    marginBottom: 15,
  },
  cardTitle: {
    fontSize: 22,
    fontWeight: "bold",
  },
  cardContent: {
    fontSize: 16,
    color: "#444",
    marginTop: 8,
  },
  input: {
    backgroundColor: "#f5f5f5",
    borderRadius: 10,
    padding: 12,
    marginBottom: 15,
    borderWidth: 1,
    borderColor: "#ccc",
  },
  closeButtonWrapper: {
    alignItems: "center",
    marginTop: 10,
  },
  footer: {
    width: "100%",
    backgroundColor: "#7a0026",
    paddingVertical: 12,
    alignItems: "center",
    position: "absolute",
    bottom: 0,
  },
  footerText: {
    color: "white",
    fontSize: 14,
    fontWeight: "bold",
  },
});


