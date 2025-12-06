// src/components/TodoItem.js
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import theme from "../styles/theme";

export default function TodoItem({ item, onToggle, onDelete }) {
    return (
        <View style={styles.item}>
            <TouchableOpacity onPress={() => onToggle(item.id)} style={styles.left}>
                <View style={[styles.checkbox, item.done && styles.checked]}>
                    {item.done && <Text style={styles.check}>✓</Text>}
                </View>
            </TouchableOpacity>

            <Text style={[styles.text, item.done && styles.done]}>{item.text}</Text>

            <TouchableOpacity onPress={() => onDelete(item.id)}>
                <Text style={styles.delete}>✕</Text>
            </TouchableOpacity>
        </View>
    );
}

const styles = StyleSheet.create({
    item: {
        backgroundColor: theme.colors.card,
        padding: 12,
        marginVertical: 6,
        borderRadius: 10,
        flexDirection: "row",
        alignItems: "center",
    },

    left: { marginRight: 10 },

    checkbox: {
        width: 26,
        height: 26,
        borderRadius: 6,
        borderWidth: 2,
        borderColor: theme.colors.muted,
        alignItems: "center",
        justifyContent: "center",
    },

    checked: {
        backgroundColor: theme.colors.primary,
        borderColor: theme.colors.primary,
    },

    check: { color: "#000", fontWeight: "800" },

    text: {
        flex: 1,
        fontSize: 16,
        color: theme.colors.text,
    },

    done: {
        textDecorationLine: "line-through",
        color: theme.colors.muted,
    },

    delete: {
        color: theme.colors.danger,
        fontSize: 18,
        paddingHorizontal: 8,
    },
});
