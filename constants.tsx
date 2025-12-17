import { AppData } from './types';

export const INITIAL_DATA: AppData = {
  propertyName: "Il Mirto",
  logoUrl: "", // Utente: Incolla qui il link del tuo logo tramite pannello Admin o codice
  sections: {
    welcome: {
      id: 'welcome',
      title: 'Benvenuto',
      subtitle: 'Accoglienza & Regole',
      iconName: 'HandHeart',
      blocks: [
        { id: 'w1', type: 'text', label: 'Benvenuti!', value: 'Siamo felici di ospitarti a Il Mirto Guesthouse. Rilassati e goditi il tuo soggiorno a Tirano. Questa guida ti aiuterà a trovare tutto ciò di cui hai bisogno.' },
        { id: 'w2', type: 'key-value', label: 'Check-in', value: 'Dalle 15:00' },
        { id: 'w3', type: 'key-value', label: 'Check-out', value: 'Entro le 10:00' },
        { id: 'w4', type: 'text', label: 'Regole della casa', value: 'Si prega di rispettare la quiete dopo le 22:00. Vietato fumare all\'interno. Non sono ammesse feste.' },
      ]
    },
    wifi: {
      id: 'wifi',
      title: 'Wi-Fi',
      subtitle: 'Connessione Internet',
      iconName: 'Wifi',
      blocks: [
        { id: 'wf1', type: 'wifi-card', label: 'IlMirto_Guest', value: 'Mirto2024!' },
        { id: 'wf2', type: 'text', label: 'Nota', value: 'Connessione ultra-veloce disponibile in tutte le stanze.' }
      ]
    },
    house: {
      id: 'house',
      title: 'La Casa',
      subtitle: 'Dotazioni & Istruzioni',
      iconName: 'Home',
      blocks: [
        { id: 'h1', type: 'text', label: 'Riscaldamento', value: 'Il termostato si trova nel corridoio. Ruota la ghiera per impostare la temperatura desiderata.' },
        { id: 'h2', type: 'text', label: 'Raccolta Differenziata', value: 'Troverai i bidoni in cucina: Giallo (Plastica), Blu (Carta), Verde (Vetro), Marrone (Organico).' },
        { id: 'h3', type: 'text', label: 'Cucina', value: 'La cucina è completamente attrezzata. Sentiti libero di usare la macchina del caffè.' }
      ]
    },
    transport: {
      id: 'transport',
      title: 'Muoversi',
      subtitle: 'Trasporti & Parcheggi',
      iconName: 'MapPin',
      blocks: [
        { id: 't1', type: 'text', label: 'Trenino Rosso', value: 'La stazione del Bernina Express è a soli 5 minuti a piedi.' },
        { id: 't2', type: 'text', label: 'Parcheggio', value: 'Parcheggio pubblico gratuito disponibile nella piazza adiacente.' },
        { id: 't3', type: 'text', label: 'Taxi', value: 'RadioTaxi Tirano: +39 02 1234567.' }
      ]
    },
    local: {
      id: 'local',
      title: 'Dintorni',
      subtitle: 'Cibo & Attività',
      iconName: 'Coffee',
      blocks: [
        { id: 'l1', type: 'list', label: 'Ristoranti Consigliati', value: 'Osteria del Vino (Cucina Valtellinese)\nPizzeria La Torre (Pizza cotta a legna)\nBistrot Centrale (Ottimo per aperitivi)' },
        { id: 'l2', type: 'text', label: 'Supermercato', value: 'Supermercato Sigma aperto fino alle 20:00, a 200m da qui.' },
        { id: 'l3', type: 'text', label: 'Da non perdere', value: 'Il Santuario della Madonna di Tirano e una gita sul Trenino Rosso del Bernina.' }
      ]
    },
    emergency: {
      id: 'emergency',
      title: 'Emergenze',
      subtitle: 'Contatti Utili',
      iconName: 'Phone',
      blocks: [
        { id: 'e1', type: 'key-value', label: 'Il tuo Host', value: '+39 333 0000000' },
        { id: 'e2', type: 'key-value', label: 'Guardia Medica', value: '116 117' },
        { id: 'e3', type: 'key-value', label: 'Emergenza Unica', value: '112' },
        { id: 'e4', type: 'text', label: 'Farmacia', value: 'Farmacia Comunale, Piazza Marinoni. Aperta h24.' }
      ]
    }
  }
};