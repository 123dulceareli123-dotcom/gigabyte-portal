// 1. CONFIGURACIÓN DE SUPABASE
const SUPABASE_URL = 'https://jlovtkaduqhlttmxagow.supabase.co';
const SUPABASE_ANON_KEY = 'sb_publishable_sy-Wvy_elS2LpFbgu2ArKw_SG3xW7wK';

const db = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

// Lista oficial de estatus de Corporativo Gigabyte
const ESTATUS_LISTA = [
  'PROCESO',
  'PEDIDO A MEXICO Ó POR MERCADOLIBRE',
  'EQUIPO ENVIADO A OTRA SUCURSAL',
  'FINALIZADO CON EXITO',
  'FINALIZADO CON EXITO Y ENTREGADO',
  'FINALIZADO SIN EXITO',
  'FINALIZADO SIN EXITO Y ENTREGADO'
];
