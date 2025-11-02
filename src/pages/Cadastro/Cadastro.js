import React from 'react';
import { View, Text, StyleSheet, Button, TextInput } from 'react-native';
import { useNavigation } from '@react-navigation/native';

export default function Cadastro() {

    const [nome, setNome] = React.useState('');
    const [email, setEmail] = React.useState('');
    const [telefone, setTelefone] = React.useState('');


    const navigation = useNavigation();
    function checarCadastro() {
        if (nome != '' && email != '' && telefone != '') {
            navigation.navigate('Detalhes', { nome: nome, email: email, telefone: telefone });
        } else {
            alert('Por favor, preencha todos os campos do cadastro.');
        }
    }

    return (
        <View style={styles.container}>

            <View>
                <Button
                    styles={styles.ButtonVolta}
                    title="Voltar"
                    onPress={() => navigation.goBack()}
                />
            </View>

            <View style={styles.Cadastro}>
                <Text>Olá Vamos iniciar o cadastro</Text>
                <TextInput
                    placeholder="Digite seu nome"
                    value={nome}
                    onChangeText={setNome}
                    style={styles.input}

                />
                <TextInput
                    placeholder="Digite seu email"
                    value={email}
                    onChangeText={setEmail}
                    style={styles.input}
                />
                <TextInput
                    placeholder="Digite sua Telefone"
                    value={telefone}
                    onChangeText={setTelefone}
                    style={styles.input}
                />
                <Button
                    title="Finalizar Cadastro"
                    onPress={() => checarCadastro()}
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
    Cadastro: {
        justifyContent: 'center',
        alignItems: 'center',
    },
    input: {
        height: 40,
        borderColor: 'gray',
        borderWidth: 1,
        marginBottom: 10,
        width: 200,
        paddingLeft: 10,
    },
});


