import React from 'react';
import { View, Text, StyleSheet, Button } from 'react-native';
import { useNavigation } from '@react-navigation/native';





export default function Detalhes({ route }) {
    const navigation = useNavigation();

    const { nome, email, telefone } = route.params;

    return (
        <View style={styles.container}>

            <View>
                <Button
                    styles={styles.ButtonVolta}
                    title="Voltar"
                    onPress={() => navigation.goBack()}
                />
            </View>

            <View style={styles.DetalhesTitulo}>
                <Text>Cadastro realizado com sucesso!</Text>
                <Text>Seus dados: </Text>
            </View>
            <View style={styles.DetalhesInfo}>
                <Text>Nome: {nome} </Text>
                <Text>Email: {email}</Text>
                <Text>Telefone: {telefone} </Text>
            </View>

            <View>
                <Button
                    title="Voltar para Home"
                    onPress={() => navigation.navigate('Home')}
                />
            </View>

        </View>

    );
}
const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#f5f5f5',
    },
    DetalhesTitulo: {
        marginBottom: 20,
        alignItems: 'center',
    },
    DetalhesInfo: {
        alignItems: 'flex-start',
    },
});
