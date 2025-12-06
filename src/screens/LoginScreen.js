import React, { useState } from "react";
import {
    View,
    Text,
    TextInput,
    TouchableOpacity,
    StyleSheet,
} from "react-native";
import axios from "axios";
import server from '../utils/backendServer'

export default function LoginScreen({ navigation }) {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const [errorMsg, setErrorMsg] = useState("");

    const handleLogin = async () => {
        if (!email || !password) {
            setErrorMsg("Please enter email & password");
            return;
        }

        try {
            const res = await axios.post(
                `${server}/user/login`,
                { email, password }
            );

            if (res.status === 200) {
                navigation.replace("Home", { user: res.data.user });
            } else {
                setErrorMsg("Invalid email or password");
            }
        } catch (err) {
            console.log(err);
            setErrorMsg("Server error. Try again");
        }
    };

    return (
        <View style={styles.container}>
            {/* Gradient Background */}
            <View style={styles.bgLayer1} />
            <View style={styles.bgLayer2} />

            <Text style={styles.title}>Welcome to Route<Text style={styles.redColor}>X</Text></Text>

            {errorMsg ? <Text style={styles.error}>{errorMsg}</Text> : null}

            {/* Email Input */}
            <View style={styles.inputWrapper}>
                <TextInput
                    placeholder="Enter Email"
                    placeholderTextColor="#ccc"
                    style={styles.input}
                    value={email}
                    onChangeText={setEmail}
                />
            </View>

            {/* Password Input with Eye Icon */}
            <View style={styles.inputWrapper}>
                <TextInput
                    placeholder="Enter Password"
                    placeholderTextColor="#ccc"
                    secureTextEntry={!showPassword}
                    style={styles.input}
                    value={password}
                    onChangeText={setPassword}
                />

                <TouchableOpacity
                    style={styles.eyeIcon}
                    onPress={() => setShowPassword(!showPassword)}
                >
                    <Text style={{ color: "#fff", fontSize: 16 }}>
                        {showPassword ? "🙈" : "👁️"}
                    </Text>
                </TouchableOpacity>
            </View>

            {/* Login Button */}
            <TouchableOpacity style={styles.btn} onPress={handleLogin}>
                <Text style={styles.btnText}>Login</Text>
            </TouchableOpacity>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: "center",
        padding: 25,
        backgroundColor: "#000",
    },

    redColor: {
        color: 'red'
    },

    bgLayer1: {
        ...StyleSheet.absoluteFillObject,
        backgroundColor: "rgba(4, 22, 39, 1)",   // deep red
    },

    bgLayer2: {
        ...StyleSheet.absoluteFillObject,
        backgroundColor: "#09294fff",
        opacity: 0.15,
    },

    title: {
        fontSize: 32,
        fontWeight: "900",
        color: "#fff",
        textAlign: "center",
        marginBottom: 45,
        letterSpacing: 1,
    },

    inputWrapper: {
        position: "relative",
        marginBottom: 18,
    },

    input: {
        backgroundColor: "rgba(255,255,255,0.1)",
        padding: 15,
        borderRadius: 12,
        color: "#fff",
        fontSize: 16,
        borderWidth: 1,
        borderColor: "rgba(255,255,255,0.2)",
    },

    eyeIcon: {
        position: "absolute",
        right: 15,
        top: 15,
    },

    btn: {
        backgroundColor: "#e53935",
        padding: 15,
        borderRadius: 12,
        marginTop: 10,
        shadowColor: "#e53935",
        shadowOffset: { width: 0, height: 10 },
        shadowOpacity: 0.5,
        shadowRadius: 8,
    },

    btnText: {
        color: "#fff",
        fontSize: 18,
        textAlign: "center",
        fontWeight: "bold",
    },

    error: {
        color: "#ff4444",
        textAlign: "center",
        marginBottom: 10,
        fontWeight: "600",
    },
});
