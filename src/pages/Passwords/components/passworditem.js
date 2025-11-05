import React from 'react'
import { Pressable, Text } from 'react-native'

export function PasswordItem({ data, removePassword }) {
    return (
        <Pressable style={styles.container} onLongPress={() => removePassword(data)}>
            <Text style={{ color: '#fff' }}>{data}</Text>
        </Pressable>
    )
}

const styles = {
    container: {
        padding: 14,
        backgroundColor: '#0e0e0e',
        borderRadius: 8,
        marginBottom: 10,
        width: '100%',
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
    },
    
}