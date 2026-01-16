import React, { useState, useEffect } from "react";
import { SafeAreaView, FlatList, StyleSheet, Text, Button, TextInput } from "react-native";
import ArticleItem from "@/components/ArticleItem";
import { getTopHeadlines, searchArticles, Article } from "@/api/gnews";

export default function HomeScreen() {
    const [articles, setArticles] = useState<Article[]>([]);
    const [search, setSearch] = useState<string>("");

    useEffect(() => {
        getTopHeadlines(10).then(setArticles);
    }, []);

    const handleSearch = async () => {
        if (search.trim() === "") return;
        const results = await searchArticles(search);
        setArticles(results);
    };

    return (
        <SafeAreaView style={styles.container}>
            <Text style={styles.header}>NewsApp</Text>
            <TextInput
                style={styles.searchInput}
                placeholder="Search articles..."
                value={search}
                onChangeText={setSearch}
            />
            <Button title="Search" onPress={handleSearch} />

            <FlatList<Article>
                data={articles}
                keyExtractor={(_, index) => index.toString()}
                renderItem={({ item }) => <ArticleItem article={item} />}
            />
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 10,
        backgroundColor: '#fff',
    },
    header: {
        fontSize: 24,
        fontWeight: 'bold',
        marginBottom: 10,
    },
    searchInput: {
        height: 40,
        borderColor: '#ccc',
        borderWidth: 1,
        borderRadius: 5,
        paddingHorizontal: 10,
        marginBottom: 10,
    },
});
