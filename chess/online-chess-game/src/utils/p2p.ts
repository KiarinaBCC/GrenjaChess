import { Peer } from 'peerjs';

const peers: { [key: string]: Peer } = {};

export const createPeer = (id: string) => {
    const peer = new Peer(id);
    peers[id] = peer;

    peer.on('open', (peerId) => {
        console.log(`Peer ${peerId} is connected`);
    });

    peer.on('connection', (conn) => {
        conn.on('data', (data) => {
            console.log(`Received data from ${conn.peer}:`, data);
            // Handle incoming data (e.g., chess moves)
        });
    });

    return peer;
};

export const connectToPeer = (myPeerId: string, remotePeerId: string) => {
    const conn = peers[myPeerId].connect(remotePeerId);

    conn.on('open', () => {
        console.log(`Connected to ${remotePeerId}`);
    });

    conn.on('data', (data) => {
        console.log(`Received data from ${remotePeerId}:`, data);
        // Handle incoming data (e.g., chess moves)
    });

    return conn;
};

export const sendData = (conn: any, data: any) => {
    conn.send(data);
};