import React, { useEffect, useRef, useState } from "react";
import { View, Text, StyleSheet } from "react-native";
import socket from '../utils/socket'

export default function BusLocationScreen({ route }) {
    const { busNo, routeNo } = route.params;
    const [location, setLocation] = useState({ latitude: null, longitude: null });
    const socketId = useRef(socket.id)

    useEffect(() => {
        socket.on("connect", () => {
            console.log("Socket connected: ", socket.id);

            socket.emit('busUpdate', {
                busId: route.bus._id,
                busNo: route.bus.busNo,
                routeNo: route.routeNo,
                lat: latitude,
                lng: longitude,
                speed: position.coords.speed || 0,
                timestamp: position.timestamp
            })
        });

        return () => {
            socket.disconnect();
        };
    }, [busNo, routeNo]);

    return (
        <View style={styles.container}>
            <Text style={styles.header}>Bus Number {busNo} - Route {routeNo}</Text>

            <View style={styles.box}>
                <Text style={styles.label}>Socket ID</Text>
                <Text style={styles.value}>{socketId}</Text>
            </View>

            <View style={styles.box}>
                <Text style={styles.label}>Current Location</Text>
                <Text style={styles.value}>Latitude: {location.latitude}</Text>
                <Text style={styles.value}>Longitude: {location.longitude}</Text>
            </View>

            <Text style={styles.info}>
                Your real-time location is being transmitted to the server.
            </Text>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 16,
        backgroundColor: "#0d0d0d",
    },
    header: {
        fontSize: 22,
        fontWeight: "bold",
        color: "#fff",
        marginBottom: 20,
        textAlign: "center",
    },
    box: {
        backgroundColor: "#1a1a2e",
        padding: 16,
        borderRadius: 12,
        marginBottom: 16,
    },
    label: {
        color: "#aaa",
        fontSize: 14,
        marginBottom: 4,
    },
    value: {
        color: "#00ff77",
        fontSize: 16,
        fontWeight: "bold",
    },
    info: {
        color: "#ccc",
        textAlign: "center",
        marginTop: 20,
    },
});
