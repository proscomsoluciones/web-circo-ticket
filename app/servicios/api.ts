import axios from 'axios';

const API_URL = 'http://127.0.0.1:8000/api'; // Match APP_URL in .env

export const api = axios.create({
    baseURL: API_URL,
    headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json'
    }
});

export interface TicketItem {
    tipo: 'adulto' | 'niño';
    cantidad: number;
}

export interface CompraPayload {
    nombre: string;
    rut?: string;
    email: string;
    funcion_id: number;
    sector_id: number;
    canal: 'online';
    tipo_pago: string;
    items: TicketItem[];
}

export interface SectorPrecio {
    tipo: string;
    precio: number;
}

export interface SectorFuncion {
    sector_id: number;
    sector: string;
    descripcion: string;
    cupos_disponibles: number;
    precios: SectorPrecio[];
}

export interface Funcion {
    id: number;
    fecha: string;
    hora: string;
    fecha_hora: string;
    fecha_hora_legible: string;
    estado: string;
    lugar: {
        id: string; // Added id
        ciudad: string;
        nombre: string;
        direccion: string;
        region?: string; // Added region as optional
    };
    sectores: SectorFuncion[];
}

export const services = {
    getFunciones: async (): Promise<Funcion[]> => {
        const response = await api.get('/funciones-cartelera');
        return response.data;
    },

    crearCompra: async (payload: CompraPayload) => {
        console.log('Sending POST to:', api.defaults.baseURL + '/compras');
        console.log('Payload:', payload);
        try {
            const response = await api.post('/compras', payload);
            // Response can be { ok: true, url: string, compra_id: number }
            return response.data;
        } catch (error: any) {
            console.error('API Error Details:', {
                url: error.config?.url,
                baseURL: error.config?.baseURL,
                method: error.config?.method,
                status: error.response?.status,
                data: error.response?.data
            });
            throw error;
        }
    }
};
