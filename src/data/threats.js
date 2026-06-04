// Threat Intelligence Mock Data for LUMETRA

export const THREAT_TYPES = {
  MALWARE: { label: 'Malware', color: '#ff2d55', icon: '🦠' },
  DDOS: { label: 'DDoS', color: '#ff6b35', icon: '💥' },
  PHISHING: { label: 'Phishing', color: '#ffb800', icon: '🎣' },
  RANSOMWARE: { label: 'Ransomware', color: '#ff2d55', icon: '🔒' },
  BRUTE_FORCE: { label: 'Fuerza Bruta', color: '#7c3aed', icon: '🔨' },
  SQL_INJECTION: { label: 'SQL Injection', color: '#f97316', icon: '💉' },
  ZERO_DAY: { label: 'Zero-Day', color: '#dc2626', icon: '⚠️' },
  CREDENTIAL: { label: 'Robo Cred.', color: '#c026d3', icon: '🔑' },
  BOT_NET: { label: 'Botnet', color: '#7c3aed', icon: '🤖' },
  MAN_IN_MIDDLE: { label: 'MitM', color: '#0ea5e9', icon: '👁️' },
};

export const SEVERITY = {
  LOW: { label: 'Baja', color: '#00ff88', bg: 'rgba(0,255,136,0.1)' },
  MEDIUM: { label: 'Media', color: '#ffb800', bg: 'rgba(255,184,0,0.1)' },
  HIGH: { label: 'Alta', color: '#ff6b35', bg: 'rgba(255,107,53,0.1)' },
  CRITICAL: { label: 'Crítica', color: '#ff2d55', bg: 'rgba(255,45,85,0.1)' },
};

export const ATTACK_ORIGINS = [
  { country: 'China', code: 'CN', x: 78, y: 35, flag: '🇨🇳' },
  { country: 'Rusia', code: 'RU', x: 65, y: 25, flag: '🇷🇺' },
  { country: 'Corea del Norte', code: 'KP', x: 80, y: 32, flag: '🇰🇵' },
  { country: 'Irán', code: 'IR', x: 60, y: 38, flag: '🇮🇷' },
  { country: 'Brasil', code: 'BR', x: 30, y: 65, flag: '🇧🇷' },
  { country: 'India', code: 'IN', x: 70, y: 42, flag: '🇮🇳' },
  { country: 'Ucrania', code: 'UA', x: 58, y: 28, flag: '🇺🇦' },
  { country: 'Vietnam', code: 'VN', x: 76, y: 45, flag: '🇻🇳' },
  { country: 'Nigeria', code: 'NG', x: 50, y: 55, flag: '🇳🇬' },
  { country: 'Rumania', code: 'RO', x: 57, y: 30, flag: '🇷🇴' },
];

export const TARGET_IPS = [
  '192.168.1.', '10.0.0.', '172.16.', '10.10.', '192.168.100.'
];

const FAKE_NAMES = [
  'Servidor Principal', 'DB Producción', 'API Gateway', 'Load Balancer',
  'Servidor Web', 'Firewall Principal', 'VPN Gateway', 'DNS Server',
  'Mail Server', 'Backup Server', 'Auth Server', 'CDN Node'
];

let threatCounter = 1000000;

export function generateThreat() {
  threatCounter++;
  const typeKeys = Object.keys(THREAT_TYPES);
  const typeKey = typeKeys[Math.floor(Math.random() * typeKeys.length)];
  const type = THREAT_TYPES[typeKey];
  
  const severityKeys = Object.keys(SEVERITY);
  const sevWeights = [0.35, 0.35, 0.2, 0.1]; // LOW, MEDIUM, HIGH, CRITICAL
  const rand = Math.random();
  let sevIdx = 0;
  let acc = 0;
  for (let i = 0; i < sevWeights.length; i++) {
    acc += sevWeights[i];
    if (rand < acc) { sevIdx = i; break; }
  }
  const severityKey = severityKeys[sevIdx];
  const severity = SEVERITY[severityKey];
  
  const origin = ATTACK_ORIGINS[Math.floor(Math.random() * ATTACK_ORIGINS.length)];
  const targetName = FAKE_NAMES[Math.floor(Math.random() * FAKE_NAMES.length)];
  const targetOctet = Math.floor(Math.random() * 254) + 1;
  const targetPrefix = TARGET_IPS[Math.floor(Math.random() * TARGET_IPS.length)];

  const originIp = `${Math.floor(Math.random()*200)+10}.${Math.floor(Math.random()*254)}.${Math.floor(Math.random()*254)}.${Math.floor(Math.random()*254)}`;
  
  return {
    id: `THR-${threatCounter}`,
    timestamp: new Date(),
    type: typeKey,
    typeLabel: type.label,
    typeColor: type.color,
    typeIcon: type.icon,
    severity: severityKey,
    severityLabel: severity.label,
    severityColor: severity.color,
    severityBg: severity.bg,
    origin: origin.country,
    originFlag: origin.flag,
    originIp,
    targetName,
    targetIp: `${targetPrefix}${targetOctet}`,
    blocked: Math.random() > 0.05, // 95% blocked
    confidence: Math.floor(Math.random() * 15 + 85), // 85-100%
    details: generateThreatDetails(typeKey, origin.country, targetName),
  };
}

function generateThreatDetails(type, origin, target) {
  const details = {
    MALWARE: `Código malicioso detectado intentando ejecutarse en ${target}. Firma viral identificada. Proceso aislado en cuarentena.`,
    DDOS: `Ataque volumétrico desde ${origin} con ${Math.floor(Math.random()*500+100)}K req/s. Tráfico anómalo filtrado automáticamente.`,
    PHISHING: `Email fraudulento interceptado. Dominio suplantador registrado hace ${Math.floor(Math.random()*10+1)} días. Remitente bloqueado.`,
    RANSOMWARE: `Intento de cifrado masivo en ${target} bloqueado. Variante identificada: ${['Lockbit', 'REvil', 'BlackCat', 'Cl0p'][Math.floor(Math.random()*4)]}. Sistema protegido.`,
    BRUTE_FORCE: `${Math.floor(Math.random()*500+100)} intentos de login fallidos en 60 segundos desde ${origin}. IP bloqueada automáticamente.`,
    SQL_INJECTION: `Payload SQL malicioso detectado en endpoint /api/query. Input sanitizado. Conexión terminada.`,
    ZERO_DAY: `Exploit desconocido detectado mediante análisis heurístico. CVE pendiente de asignación. Parche temporal aplicado.`,
    CREDENTIAL: `${Math.floor(Math.random()*50+10)} credenciales comprometidas detectadas en fuga de datos. Usuarios notificados y passwords reseteados.`,
    BOT_NET: `Red de ${Math.floor(Math.random()*1000+200)} bots controlados desde ${origin} intentando infiltrarse. Tráfico bloqueado en perimetro.`,
    MAN_IN_MIDDLE: `Intento de intercepción SSL/TLS detectado entre cliente y ${target}. Certificado verificado. Conexión asegurada.`,
  };
  return details[type] || 'Amenaza detectada y neutralizada automáticamente por LUMETRA AI Shield.';
}

export function generateNetworkData() {
  const now = Date.now();
  return Array.from({ length: 20 }, (_, i) => ({
    time: new Date(now - (19 - i) * 3000).toLocaleTimeString('es', { hour: '2-digit', minute: '2-digit', second: '2-digit' }),
    inbound: Math.floor(Math.random() * 800 + 200),
    outbound: Math.floor(Math.random() * 400 + 100),
    blocked: Math.floor(Math.random() * 50 + 5),
    safe: Math.floor(Math.random() * 700 + 200),
  }));
}

export const SECURITY_METRICS = {
  score: 94,
  threatsToday: 2847,
  blockedToday: 2704,
  criticalAlerts: 3,
  activeConnections: 1247,
  endpoints: 156,
  vulnerabilities: 8,
  uptime: 99.97,
};

export const TOP_THREATS_BY_TYPE = [
  { name: 'Brute Force', value: 1247, color: '#7c3aed' },
  { name: 'Malware', value: 834, color: '#ff2d55' },
  { name: 'Phishing', value: 623, color: '#ffb800' },
  { name: 'DDoS', value: 412, color: '#ff6b35' },
  { name: 'SQL Injection', value: 289, color: '#f97316' },
  { name: 'Otros', value: 156, color: '#4a6a8a' },
];

export const WEEKLY_THREATS = [
  { day: 'Lun', threats: 1234, blocked: 1198, critical: 5 },
  { day: 'Mar', threats: 1876, blocked: 1822, critical: 8 },
  { day: 'Mié', threats: 1543, blocked: 1501, critical: 3 },
  { day: 'Jue', threats: 2134, blocked: 2089, critical: 11 },
  { day: 'Vie', threats: 2891, blocked: 2845, critical: 7 },
  { day: 'Sáb', threats: 1654, blocked: 1623, critical: 4 },
  { day: 'Dom', threats: 987, blocked: 967, critical: 2 },
];

export const AI_RESPONSES = [
  {
    keywords: ['sql', 'injection', 'inyección'],
    response: `**SQL Injection detectado en tu sistema.**\n\nAnálisis IA:\n• Vector: Endpoint /api/users?id=\n• Payload: ' OR '1'='1\n• Riesgo: CRÍTICO\n\nAcciones tomadas automáticamente:\n✅ Input sanitizado con parameterized queries\n✅ WAF rule #4471 activada\n✅ IP bloqueada por 24h\n\nRecomendación: Actualizar validación de inputs en módulo auth. Ver CVE-2024-1337.`
  },
  {
    keywords: ['ddos', 'ataque', 'volumétrico'],
    response: `**Ataque DDoS mitigado exitosamente.**\n\nMétricas del ataque:\n• Pico: 2.3M req/seg\n• Origen: 847 IPs distribuidas (China, Rusia)\n• Duración: 14 minutos\n\nRespuesta LUMETRA AI:\n✅ Rate limiting activado automáticamente\n✅ CDN absorbe 94% del tráfico\n✅ IPs maliciosas en blacklist global\n✅ Servicio 100% disponible durante el ataque`
  },
  {
    keywords: ['malware', 'virus', 'ransomware'],
    response: `**Análisis de Malware completado.**\n\nResultado del scan:\n• Archivos analizados: 15,847\n• Amenazas encontradas: 3\n• Quarantine: ✅ Activa\n\nArchivos comprometidos:\n🔴 invoice_2024.exe → Trojan.GenericKD\n🔴 update.dll → Ransomware.LockBit\n🟡 setup.msi → PUA.Adware\n\nTodos los archivos aislados. Reconstrucción desde backup disponible.`
  },
  {
    keywords: ['score', 'puntuación', 'seguridad', 'análisis'],
    response: `**Reporte de Seguridad - ${new Date().toLocaleDateString('es')}**\n\nPuntuación Global: **94/100** 🟢\n\nDesglose:\n• Autenticación: 98/100 ✅\n• Cifrado: 96/100 ✅\n• Parcheado: 87/100 ⚠️\n• Firewall: 99/100 ✅\n• Endpoints: 91/100 ✅\n\nAcción prioritaria: 8 vulnerabilidades pendientes de parchear. Impacto estimado en score: +5pts.`
  },
  {
    keywords: ['vulnerabilidad', 'parche', 'cve'],
    response: `**Vulnerabilidades activas detectadas: 8**\n\nCríticas (2):\n🔴 CVE-2024-21413 - Microsoft Outlook RCE (CVSS 9.8)\n🔴 CVE-2024-3400 - PAN-OS RCE (CVSS 10.0)\n\nAltas (3):\n🟠 CVE-2024-1708 - ConnectWise Path Traversal\n🟠 CVE-2024-20767 - Adobe ColdFusion\n🟠 CVE-2024-4040 - CrushFTP Server RCE\n\nParches disponibles para todas. Ventana de mantenimiento recomendada: Esta noche 02:00.`
  },
  {
    keywords: ['phishing', 'email', 'correo'],
    response: `**Análisis Antiphishing completado.**\n\nEmails procesados hoy: 2,847\n• Legítimos: 2,591 ✅\n• Sospechosos: 198 ⚠️\n• Phishing confirmado: 58 🔴\n• Malware adjunto: 12 🔴\n\nÚltima campaña bloqueada:\n📧 Origen: facturacion@srii-gov.ec (suplantando SRI)\n🎯 Objetivo: Robo de credenciales bancarias\n👥 Destinatarios protegidos: 47 empleados\n\nTodos los emails maliciosos eliminados antes de entrega.`
  },
];

export function getAIResponse(query) {
  const lowerQuery = query.toLowerCase();
  for (const r of AI_RESPONSES) {
    if (r.keywords.some(k => lowerQuery.includes(k))) {
      return r.response;
    }
  }
  return `**Análisis IA en progreso...**\n\nConsulta procesada: "${query}"\n\nEstado actual del sistema:\n✅ Todos los escudos activos\n✅ ${(Math.floor(Math.random() * 500 + 2500)).toLocaleString()} amenazas bloqueadas hoy\n✅ Score de seguridad: 94/100\n\nSin alertas críticas en este momento. ¿Deseas un análisis más profundo de algún vector específico?`;
}
