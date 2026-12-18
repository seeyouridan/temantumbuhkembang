// Ukuran
export const CARD_W = 260;
export const CARD_H = 347;
export const STRAP_W = 34; // lebar tali (px)

// Tali
export const SEGMENTS = 16; // makin banyak = tali makin halus & lentur
export const ROPE_LEN = 360; // panjang tali saat diam
export const ANCHOR_Y = -120; // titik gantung berada DI ATAS tepi section (di area biru)
export const BEND = 0.04; // kekakuan tali (0 = selembut tali tipis)

// Fisika
export const GRAVITY = 2200; // makin besar = ayunan makin cepat
export const DAMPING = 0.995; // makin kecil = ayunan makin cepat berhenti
export const CARD_INV_MASS = 0.25; // makin kecil = kartu makin "berat"
export const ITERATIONS = 12;
export const STEP = 1 / 120;

// Tali bisa molor saat ditarik, lalu menyusut balik saat dilepas
export const MAX_STRETCH = 4; // batas molor (4 = sampai 4x panjang awal)
export const STRETCH_K = 60; // kekuatan tali menyusut balik
export const STRETCH_C = 7; // redaman penyusutan (makin kecil = makin memantul)

// Turunan
export const SEG_LEN = ROPE_LEN / SEGMENTS;
export const CARD_D = CARD_H / 2; // jarak klip ke pusat kartu
