import React from "react";
import { View, Text, Image, StyleSheet, TouchableOpacity } from "react-native";
import { Article } from "../api/gnews";

interface Props {
    article: Article;
}

export default function ArticleItem({ article }: Props) {
    return (
        <TouchableOpacity style={styles.container} onPress={() => {}}>
            {article.image && (
                <Image source={{ uri: article.image }} style={styles.image} />
            )}
            <View style={styles.textContainer}>
                <Text style={styles.title}>{article.title}</Text>
                <Text style={styles.author}>{article.author}</Text>
            </View>
        </TouchableOpacity>
    );
}

const styles = StyleSheet.create({
    container: {
        padding: 10,
        marginVertical: 5,
        borderColor: '#ccc',
        borderWidth: 1,
        borderRadius: 5,
        flexDirection: 'row',
        alignItems: 'center',
    },
    image: {
        width: 100,
        height: 100,
        marginRight: 10,
        borderRadius: 5,
    },
    textContainer: {
        flex: 1,
    },
    title: {
        fontSize: 16,
        fontWeight: 'bold',
    },
    author: {
        fontSize: 14,
        color: '#555',
        marginTop: 5,
    },
});