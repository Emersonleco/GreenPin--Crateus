import React, { useEffect, useState } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import styles from './Mapa.module.css';

// 1. CONFIGURAÇÃO DE ÍCONES (PINOS COLORIDOS)
const createIcon = (colorFilter) => {
  return new L.Icon({
    iconUrl: 'https://unpkg.com/leaflet@1.7.1/dist/images/marker-icon.png',
    iconRetinaUrl: 'https://unpkg.com/leaflet@1.7.1/dist/images/marker-icon-2x.png',
    shadowUrl: 'https://unpkg.com/leaflet@1.7.1/dist/images/marker-shadow.png',
    iconSize: [25, 41],
    iconAnchor: [12, 41],
    popupAnchor: [1, -34],
    shadowSize: [41, 41],
    className: colorFilter
  });
};

const icones = {
  plastico: createIcon(styles.iconVerde),
  comum: createIcon(styles.iconCinza),
  pev: createIcon(styles.iconAmarelo),
  usuario: createIcon(styles.iconAzul)
};

// 2. DADOS DOS PONTOS DE GREENPIN (CRATEÚS)
const pontosIniciais = [
  { id: 1, nome: "Ecoponto Central - Plásticos", lat: -5.186426, lng: -40.631653, tipo: 'plastico', descricao: "Aceita PET, PEAD e plásticos filme." },
  { id: 2, nome: "Lixeira de Recicláveis Praça", lat: -5.186173, lng: -40.632021, tipo: 'comum', descricao: "Descarte seletivo padrão." },
  { id: 3, nome: "Ponto de Entrega Voluntária (PEV)", lat: -5.188673, lng: -40.634593, tipo: 'pev', descricao: "Focado em embalagens de produtos de limpeza." },
  { id: 4, nome: "Ponto de Coleta", lat: -5.186340, lng: -40.633174, tipo: 'comum', descricao: "Coleta de lixo comum." }
];

// 3. LÓGICA DE COLETA POR ÁREA
const obterCronogramaColeta = (lat, lng) => {
  // Exemplo: Se estiver próximo ao Centro (ajuste conforme os bairros reais)
  if (lat > -5.187) {
    return "Segunda, Quarta e Sexta (Manhã)";
  } else {
    return "Terça, Quinta e Sábado (Noite)";
  }
};

// Componente para mover o mapa suavemente até o usuário
const RecenterMap = ({ coords }) => {
  const map = useMap();
  useEffect(() => {
    if (coords) map.flyTo(coords, 17);
  }, [coords, map]);
  return null;
};

const Mapa = () => {
  const [pontos] = useState(pontosIniciais);
  const [minhaPosicao, setMinhaPosicao] = useState(null);
  const [infoColeta, setInfoColeta] = useState("");
  
  const centroCrateus = [-5.186869, -40.632678];

  const localizarUsuario = () => {
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const coords = [pos.coords.latitude, pos.coords.longitude];
        setMinhaPosicao(coords);
        setInfoColeta(obterCronogramaColeta(coords[0], coords[1]));
      },
      () => alert("Por favor, ative o GPS para ver a coleta na sua área!")
    );
  };

  return (
    <div className={styles.container}>
      {/* HEADER FIXO */}
      <header className={styles.header}>
        <span className={styles.logoIcon}>📍</span>
        <h1>GreenPin Crateús</h1>
      </header>

      {/* BARRA DE INFORMAÇÃO DA COLETA (SÓ APARECE COM GPS) */}
      {minhaPosicao && (
        <div className={styles.barraColeta}>
          <span className={styles.iconCaminhao}>🚚</span>
          <div>
            <strong>Coleta de lixo na sua área:</strong>
            <p>{infoColeta}</p>
          </div>
        </div>
      )}

      {/* BOTÃO DE GPS */}
      <button className={styles.btnLocalizacao} onClick={localizarUsuario} title="Minha Localização">
        🎯
      </button>

      {/* LEGENDA */}
      <aside className={styles.legenda}>
        <h3>Legenda</h3>
        <ul>
          <li><span className={`${styles.dot} ${styles.bgVerde}`}></span> Reciclagem Plástica</li>
          <li><span className={`${styles.dot} ${styles.bgAmarelo}`}></span> PEV (Tampinhas)</li>
          <li><span className={`${styles.dot} ${styles.bgCinza}`}></span> Resíduo Comum</li>
        </ul>
      </aside>

      {/* MAPA */}
      <MapContainer center={centroCrateus} zoom={15} style={{ height: "100%", width: "100%" }}>
        <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
        
        {minhaPosicao && <RecenterMap coords={minhaPosicao} />}
        
        {minhaPosicao && (
          <Marker position={minhaPosicao} icon={icones.usuario}>
            <Popup>Você está aqui! 📍</Popup>
          </Marker>
        )}

        {pontos.map((ponto) => (
          <Marker 
            key={ponto.id} 
            position={[ponto.lat, ponto.lng]} 
            icon={icones[ponto.tipo] || icones.comum}
          >
            <Popup>
              <div style={{ textAlign: 'center' }}>
                <h3 style={{ margin: 0 }}>{ponto.nome}</h3>
                <p>{ponto.descricao}</p>
              </div>
            </Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  );
};

export default Mapa;