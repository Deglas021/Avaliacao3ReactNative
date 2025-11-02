import React from 'react';
import { View, Text, StyleSheet, Button } from 'react-native';
import { useNavigation } from '@react-navigation/native';

export default function Home() {

    const navigation = useNavigation();

    return (
        <View style={styles.container}>
            <Text style={styles.title}>
                Este aplicativo foi desenvolvido como atividade para
                prática de navegação entre telas no React Native.</Text>
            <Button
                title="Ir para Cadastro"
                onPress={() => navigation.navigate('Cadastro')}
            />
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
    title: {
        fontSize: 18,
        textAlign: 'center',
        marginHorizontal: 20,
    },
});
