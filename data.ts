import { Product } from './types';

export const staticProducts: Product[] = [
  {
    id: 'premium-wool-overcoat',
    name: 'Premium Wool Overcoat',
    brand: 'Sartorial Co.',
    category: 'Apparel',
    price: 495.00,
    rating: 4.5,
    reviewsCount: 128,
    description: 'Experience unparalleled warmth and structured elegance with our heavyweight wool blend overcoat. Designed for the modern professional, it features precise tailoring, functional deep pockets, and a timeless silhouette that transitions effortlessly from the boardroom to evening engagements.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDtGracFFPljLuslkXHPRKL0I8B4N0eSCaOG-InOEnmJT-DxWu5_yCL7Hjts4W0-fuDTCvjnO7Yy-x7EL8Iqr-8fp2SQ8ajnUk2FyS-GWH5PSF8_AXcGb9n3ZmJz1jsCLHRdjcabINQgPVHo1pEV8YgJ4t0nz76T0vlTjZDm2Sy7BjxBnY-YwhpymhqKSx-XMKogLfEu8-xW1kc9DAnYVmBOKgIVsR3lutcjOAjrIBjJwKA0s1tgVNwG3D2HeBupa2PsLMJYHvSCPPw',
    images: [
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDtGracFFPljLuslkXHPRKL0I8B4N0eSCaOG-InOEnmJT-DxWu5_yCL7Hjts4W0-fuDTCvjnO7Yy-x7EL8Iqr-8fp2SQ8ajnUk2FyS-GWH5PSF8_AXcGb9n3ZmJz1jsCLHRdjcabINQgPVHo1pEV8YgJ4t0nz76T0vlTjZDm2Sy7BjxBnY-YwhpymhqKSx-XMKogLfEu8-xW1kc9DAnYVmBOKgIVsR3lutcjOAjrIBjJwKA0s1tgVNwG3D2HeBupa2PsLMJYHvSCPPw',
      'https://lh3.googleusercontent.com/aida-public/AB6AXuABxyrLZxUVd_uryXBtn5qdEKSG8EzCSTG1htA3JQnFgU6yeL--Qqb57fR_prxJH3yCdocWBzzlYvTBA-bw_rRO6wMarwdg_R_H52mPv6zj1j9_nseyr7RuZI4DvLFUWmsagrI1OPkN7fgLCJTkHD0xsJxAQKV_p1_jVdZ5R586CW6YQVN1EHbgQGE3Mi9Hid_tX1S_cNMKz6i1uSUHe0GV0nW-m19H2kjjBcp_b32AWq_VmUp4qjBGyG-6AWBURCQPO7lysBSj3jTr',
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBLrve6RLk-453CdOTNxM6CqICtW5beqcrrzNC1rzhz4phUyIkbcnOqlq_6F9fBCQmpGE1UGKynSmZ23rE3cCKXgDMSEteIzjJfrKP64E_TUDgJku81S7gd7N5MkFP5VG1EwO21bBGpKSOhjsUsYLXV8bKdFslW_r1lkrWjHNjTgiF-HI12wQ2UKw-PXEcX23ADMGl7zmqROSCaCVhfnqMFSj_mM_tg591Gzad4mKDn2a96END8k0kxjG6fiBud8FihxZDLjl88tmwJ',
      'https://lh3.googleusercontent.com/aida-public/AB6AXuB2WD_8oOPGeIdMINTjbrPzDvb8dxo-lNfGGfIjuHnCkqJQxw77Ai8Cob2vl7GbFjjgzv3ReHyI45po6Ulw_RA3chNGHU7w_SUVBW0MHMiSvNz2E2Q7ZO8PXLi2xjafxJfeMxofHFFicrLekFHMJNwDcGd_5r1ApJ-pntfuwgj8WI99t5Znmmv8VHgIDm2EBmR2z5vvfzFA7wcLuhpApnklKiQoSTML7F-EtZTIhuiew3u1w42-rH4gycGK5oC-DEXka8XJg25i07hq'
    ],
    colors: [
      { name: 'Charcoal', hex: '#1C2024' },
      { name: 'Navy', hex: '#1F3A60' },
      { name: 'Camel', hex: '#A89F91' }
    ],
    sizes: ['S', 'M', 'L', 'XL'],
    specs: [
      '80% Virgin Wool, 20% Cashmere',
      'Notched lapels, single-breasted',
      'Fully lined interior',
      'Dry clean only'
    ],
    inStock: true,
    stockCount: 8
  },
  {
    id: 'aeroknit-runner-pro',
    name: 'AeroKnit Runner Pro',
    brand: 'LUXE Performance',
    category: 'Apparel',
    price: 144.00,
    originalPrice: 180.00,
    discount: '-20%',
    rating: 4.9,
    reviewsCount: 341,
    description: 'Engineering meets comfort. AeroKnit features high-airflow dynamic stitching, responsive shock absorbing cores, and an ultra-lightweight profile for seamless natural motion.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCsQ7qE2YpS9ei4RDRhSo3nB9N6QChgSDViC3KMsUXGn728dMJue99vws_mK_Hu3vSpSU-rV8HqUOUXj7QhhaUfPl1q7Nc3gkJ2h7uYEAXuBpbejjE_7SWF4Ruh1Hl7KNI9NH28OCCm7RRVwdLHXZnC98vaH0APuHZgsF99VUKCBn_jEEiYU7rj4rutPY6S4ohc_qgcaTVO9vsVEqjx4owVvws89CF3SL4O9YdFDlM7G0RF8cjwI7SAmxupX0mS-ov39nPW3bWSUdFi',
    images: [
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCsQ7qE2YpS9ei4RDRhSo3nB9N6QChgSDViC3KMsUXGn728dMJue99vws_mK_Hu3vSpSU-rV8HqUOUXj7QhhaUfPl1q7Nc3gkJ2h7uYEAXuBpbejjE_7SWF4Ruh1Hl7KNI9NH28OCCm7RRVwdLHXZnC98vaH0APuHZgsF99VUKCBn_jEEiYU7rj4rutPY6S4ohc_qgcaTVO9vsVEqjx4owVvws89CF3SL4O9YdFDlM7G0RF8cjwI7SAmxupX0mS-ov39nPW3bWSUdFi'
    ],
    colors: [{ name: 'Crimson', hex: '#BA1A1A' }],
    sizes: ['8', '9', '10', '11'],
    specs: ['Airflow upper structure', 'Shock cushioning core', 'Recycled organic yarn'],
    inStock: false,
    stockCount: 0
  },
  {
    id: 'minimalist-chrono-watch',
    name: 'Minimalist Chrono Watch',
    brand: 'Aura Labs',
    category: 'Accessories',
    price: 299.00,
    rating: 4.7,
    reviewsCount: 88,
    description: 'Crafted with premium grade stainless steel sandblasted casework and modular Italian calf leather bands. Powered by precise high-torque silent quartz movements.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBskoMNk_BDmxI8Z3fhnuC3LEXoYsjTQVWO8tILlU_eKkLdcdtUFAU01WqxhJyRU3-gq931-QGAAT-3LSfCfWVuUylzzjA3Dy61qCLS6MK7lM-LLtY8v3p3XXaH62VHZKkea9-Unbntcbi06ePLlo3D1AAtv7LiXkJzX5ZJxVfBHzpm2uNNOvJthKG9p4dgfyL3iSK6tJG3MIpddfRSYHiwAq0CD8k3mFoTR0jwpKk0YXFEgwVgNDa8dXgCbS4MFMs4PqjJpuCuEBCR',
    images: [
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBskoMNk_BDmxI8Z3fhnuC3LEXoYsjTQVWO8tILlU_eKkLdcdtUFAU01WqxhJyRU3-gq931-QGAAT-3LSfCfWVuUylzzjA3Dy61qCLS6MK7lM-LLtY8v3p3XXaH62VHZKkea9-Unbntcbi06ePLlo3D1AAtv7LiXkJzX5ZJxVfBHzpm2uNNOvJthKG9p4dgfyL3iSK6tJG3MIpddfRSYHiwAq0CD8k3mFoTR0jwpKk0YXFEgwVgNDa8dXgCbS4MFMs4PqjJpuCuEBCR'
    ],
    colors: [{ name: 'Slate White', hex: '#FFFFFF' }],
    sizes: ['40mm'],
    specs: ['Japanese quartz movement', 'Sapphire crystal front face', '50m water resistant']
  },
  {
    id: 'studio-pro-wireless',
    name: 'Studio Pro Wireless Headphones',
    brand: 'Sonic Sound',
    category: 'Accessories',
    price: 349.00,
    rating: 4.8,
    reviewsCount: 165,
    description: 'Over-ear physical acoustics with pure-analog filtering and hybrid dynamic noise isolation. Provides uncompressed studio-monitoring quality across extended wireless spectrums.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD8MocjR1oFsRHbcV4Qaf8_El8Y52nAyPb1z1wmYtxWB2wFN9yu4pEQtFCYaY16-gC94vqpFelEkjzr4urT3rmv5TJlsduju5eTj5PFsQcVfOltteI6lr9HD6b0jhhKqS3bJot837DBS2qe5nXbCYxSb28A0EPIN3s06IKAhaKSP5PQAibRalwRl79BfCpdQgsSWUVvtZLiDcyapNoIFIzoiKB3ZoxH6_eZwCtxt_xJ6q2K3628SFgbfW_dEOVyIJACVVNmdD7cSZfG',
    images: [
      'https://lh3.googleusercontent.com/aida-public/AB6AXuD8MocjR1oFsRHbcV4Qaf8_El8Y52nAyPb1z1wmYtxWB2wFN9yu4pEQtFCYaY16-gC94vqpFelEkjzr4urT3rmv5TJlsduju5eTj5PFsQcVfOltteI6lr9HD6b0jhhKqS3bJot837DBS2qe5nXbCYxSb28A0EPIN3s06IKAhaKSP5PQAibRalwRl79BfCpdQgsSWUVvtZLiDcyapNoIFIzoiKB3ZoxH6_eZwCtxt_xJ6q2K3628SFgbfW_dEOVyIJACVVNmdD7cSZfG'
    ],
    colors: [{ name: 'Matte Black', hex: '#1C1C1E' }],
    sizes: ['Universal'],
    specs: ['40mm custom bio-diaphragm', '50hr premium battery', 'Multipoint low-latency BT 5.3']
  },
  {
    id: 'signature-leather-tote',
    name: 'Signature Leather Tote',
    brand: 'Sartorial Co.',
    category: 'Accessories',
    price: 189.00,
    originalPrice: 250.00,
    discount: 'Sale',
    rating: 4.6,
    reviewsCount: 92,
    description: 'An elegant statement piece. Sourced from certified full-grain European hides, hand-stitched detailing, reinforced inner computer pockets, and lightweight carrying structure.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAbwp6ClhxLtv5L_mMCIRu5iuJHkyU6ODb7p5VP22l2PuDOYlbqxRG9dL2Gxil8wRm3KgEHeBLeOyGOPSIXmnQtF-f1oQjx2DVoq-MwCuB3Am8D_0obnP0iOMuFChxk1RdLrks1nThEiK6z1iYvyvunG2eFtN_uHVpuBUNbDMRE893tjMk8WJaae8t0zMseaW2O7xgP-SJ9PLihQYCIL_DAQQM2MHggsdAVf_NELh3PBzwk_AClAi3cBeR3_J61Hw1lJTYYWyiMY97L',
    images: [
      'https://lh3.googleusercontent.com/aida-public/AB6AXuAbwp6ClhxLtv5L_mMCIRu5iuJHkyU6ODb7p5VP22l2PuDOYlbqxRG9dL2Gxil8wRm3KgEHeBLeOyGOPSIXmnQtF-f1oQjx2DVoq-MwCuB3Am8D_0obnP0iOMuFChxk1RdLrks1nThEiK6z1iYvyvunG2eFtN_uHVpuBUNbDMRE893tjMk8WJaae8t0zMseaW2O7xgP-SJ9PLihQYCIL_DAQQM2MHggsdAVf_NELh3PBzwk_AClAi3cBeR3_J61Hw1lJTYYWyiMY97L'
    ],
    colors: [{ name: 'Caramel', hex: '#C68B59' }],
    sizes: ['Fits 14" Laptop'],
    specs: ['Full-grain luxury leather', 'Internal zip organizer', 'Gold-plated brass accessories']
  },
  {
    id: 'aura-smartwatch-pro',
    name: 'Aura Smartwatch Pro',
    brand: 'Aura Labs',
    category: 'Electronics',
    price: 199.00,
    originalPrice: 285.00,
    discount: '-30%',
    rating: 4.8,
    reviewsCount: 512,
    description: 'With uncompromised health sensors, bright sunlight readable circular display, and robust aluminum housing to guide metrics.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBKzIo8QbZTWBF21pd3gXpiO0B-WbKpre7UhlOqYttJWiH0ifEFTwe8HJ2eAya9xfSl_NjIFVcmVgEz4YJwPgGpx_b7xCuBqXt8f2XWIBk5O4GxGrpsN8bD0qNNTbyC_kijXaZB9oyf1z8i_pfGCyMK1Ys5ab21PTc0WkEWJnRbB_at2tJQNU3jybzezbxGWn4nXIMoT360o88sPbhdKTQLq7D_-56n1YnLTdYyK9rhicteqEkLGiLnG9AAmTieMN6iBlEP8rGhj-ar',
    images: ['https://lh3.googleusercontent.com/aida-public/AB6AXuBKzIo8QbZTWBF21pd3gXpiO0B-WbKpre7UhlOqYttJWiH0ifEFTwe8HJ2eAya9xfSl_NjIFVcmVgEz4YJwPgGpx_b7xCuBqXt8f2XWIBk5O4GxGrpsN8bD0qNNTbyC_kijXaZB9oyf1z8i_pfGCyMK1Ys5ab21PTc0WkEWJnRbB_at2tJQNU3jybzezbxGWn4nXIMoT360o88sPbhdKTQLq7D_-56n1YnLTdYyK9rhicteqEkLGiLnG9AAmTieMN6iBlEP8rGhj-ar'],
    colors: [{ name: 'Charcoal Black', hex: '#231A11' }],
    sizes: ['44mm'],
    specs: ['Always-on Circular AMOLED', 'Heart and blood activity tracker', '7-day active battery']
  },
  {
    id: 'sonic-headphones-isolation',
    name: 'Sonic Noise-Cancelling Headphones',
    brand: 'Sonic Sound',
    category: 'Audio',
    price: 249.99,
    originalPrice: 295.00,
    discount: '-15%',
    rating: 4.7,
    reviewsCount: 198,
    description: 'Experience professional focus acoustic isolations. Rich sound stages with crisp digital active adjustments.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBrWkUGZWS6AAJ3CIX3uS8g9d_2FzPfPvHA_3_UItZ5ASGcv4D-t2FslT-hQIV9qdBJwJD0t76zSRnht3TYg6kCuR4zTxGKQrR0H1mlb1A_MvrD2yDr6nakGUSG1TCdsey4te2yDFAjESk6bMp0EULso3KCh4NankyiBO0TivoIdwvzTVialutpd-m0_rlxuPFNuQ_PDZ0KTm7c5dTO2QiLZm9YZaqQ29zcSmZ-jS15nnEtExsUFTmzy5rZc8ut9b2FNCxD3PPZI_z-',
    images: ['https://lh3.googleusercontent.com/aida-public/AB6AXuBrWkUGZWS6AAJ3CIX3uS8g9d_2FzPfPvHA_3_UItZ5ASGcv4D-t2FslT-hQIV9qdBJwJD0t76zSRnht3TYg6kCuR4zTxGKQrR0H1mlb1A_MvrD2yDr6nakGUSG1TCdsey4te2yDFAjESk6bMp0EULso3KCh4NankyiBO0TivoIdwvzTVialutpd-m0_rlxuPFNuQ_PDZ0KTm7c5dTO2QiLZm9YZaqQ29zcSmZ-jS15nnEtExsUFTmzy5rZc8ut9b2FNCxD3PPZI_z-'],
    colors: [{ name: 'Deep Black', hex: '#1C1A17' }],
    sizes: ['Adjustable'],
    specs: ['Active noise reduction layers', 'Hi-Res certified audio driver', 'Sweat & water proofing']
  },
  {
    id: 'echo-core-hub',
    name: 'Echo Core Hub',
    brand: 'Aura Labs',
    category: 'Smart Home',
    price: 89.00,
    originalPrice: 149.00,
    discount: '-40%',
    rating: 4.6,
    reviewsCount: 74,
    description: 'The elegant core speaker. Serves as your unified house vocal orchestrator and premium audio transmitter with deep, booming base resonators.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDZwBrxZU_fMFkexwdcFuWfpLk7XbToeGjy6f2xpc1G1ydTM2b8PCLG6VqULCUUlUYytULb2QJPhypE04VyGD6a9ivRMhvh0VUag9J2tDvDneXLKNLlDRS7B-UM6SZSbQ8xOSgL-uEREI7L4VA-EuFXno7GVAzIqxpEENaYLp-5fd2_VoQRNUKimcW07bM9xqUpXzRtH6C4uCfWVvb1Rbc4uZYxifMpP_KBVkG5Ny0TPzQ_vMUKcXyaOpXWLIXlpnPbZC9oCpjYdaEx',
    images: ['https://lh3.googleusercontent.com/aida-public/AB6AXuDZwBrxZU_fMFkexwdcFuWfpLk7XbToeGjy6f2xpc1G1ydTM2b8PCLG6VqULCUUlUYytULb2QJPhypE04VyGD6a9ivRMhvh0VUag9J2tDvDneXLKNLlDRS7B-UM6SZSbQ8xOSgL-uEREI7L4VA-EuFXno7GVAzIqxpEENaYLp-5fd2_VoQRNUKimcW07bM9xqUpXzRtH6C4uCfWVvb1Rbc4uZYxifMpP_KBVkG5Ny0TPzQ_vMUKcXyaOpXWLIXlpnPbZC9oCpjYdaEx'],
    colors: [{ name: 'Obsidian Grey', hex: '#444444' }],
    sizes: ['Compact'],
    specs: ['360-degree surrounding acoustic array', 'Smart interface integrations', 'Acoustic room correction technology']
  },
  {
    id: 'essential-pima-cotton-tee',
    name: 'Essential Pima Cotton Tee',
    brand: 'Sartorial Co.',
    category: 'Apparel',
    price: 22.50,
    originalPrice: 30.00,
    discount: '-25%',
    rating: 4.5,
    reviewsCount: 220,
    description: 'A luxurious touch for everyday wear. Spun from 100% fine long-staple Pima cotton for high durability, extraordinary softness, and clean minimalist posture.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBxE0vh-t9TPK9VrfCi71bMyZ7p22Z4_vEjHYSdGX34fhlqD_tEtMmd4jSnEt3M9_z0_AzI9Ef6JmoEgk9z_AP1oJqQJlTLmnilDgORfBCXkrldWmRDLJDkH9sU_9ItRiIOfMzUpKX4bFz3eLI34aklVKo3vWog2BUfKLLPzimFNz8R9roaUjF60PWaWDloKTAMTSBuxZCxXaGWrJNNmvnhDWVnr5YkE8Oc8E_GEsL8Ws8n8aMbxJc1hgfo3aZSiGj-yAzaHl4YFC04',
    images: ['https://lh3.googleusercontent.com/aida-public/AB6AXuBxE0vh-t9TPK9VrfCi71bMyZ7p22Z4_vEjHYSdGX34fhlqD_tEtMmd4jSnEt3M9_z0_AzI9Ef6JmoEgk9z_AP1oJqQJlTLmnilDgORfBCXkrldWmRDLJDkH9sU_9ItRiIOfMzUpKX4bFz3eLI34aklVKo3vWog2BUfKLLPzimFNz8R9roaUjF60PWaWDloKTAMTSBuxZCxXaGWrJNNmvnhDWVnr5YkE8Oc8E_GEsL8Ws8n8aMbxJc1hgfo3aZSiGj-yAzaHl4YFC04'],
    colors: [{ name: 'Bone White', hex: '#F0EFEB' }],
    sizes: ['S', 'M', 'L', 'XL'],
    specs: ['100% GOTS Organic Pima Cotton', 'Reinforced neck stitches', 'Pre-shrunk fibers']
  }
];

const apparelBrands = ["Sartorial Co.", "LUXE Performance", "Aether Wear", "Nordic Loom", "Suede & Stitch"];
const apparelSubcategories = [
  { name: "Silk Lounge Robe", basePrice: 185, desc: "A luxurious Silk lounge robe crafted with authentic mulberry silk, providing premium comfort and elegant draping." },
  { name: "Cashmere Turtleneck", basePrice: 220, desc: "An ultra-soft cashmere turtleneck knitted from fine Mongolian fibers for lightweight warmth and supreme posture." },
  { name: "Tailored Linen Blazer", basePrice: 280, desc: "A breathable, crisp linen blazer styled with a modern tailored cut, unstructured shoulders, and subtle texture." },
  { name: "Italian Leather Loafers", basePrice: 310, desc: "Hand-finished Italian calf leather loafers with a cushioned leather insole and Goodyear welted sole for timeless elegance." },
  { name: "Pleated Wool Trousers", basePrice: 165, desc: "Elegant pleated trousers made of fine worsted wool, featuring professional drape and an adjustable waist tab." },
  { name: "Merino Wool Sweater", basePrice: 145, desc: "A fine gauge crewneck sweater knitted from extra-fine Australian Merino wool, perfect for lightweight layering." },
  { name: "Premium Denim Jeans", basePrice: 130, desc: "Selvedge denim jeans woven in historic mills, offering a rich indigo hue and structured, comfortable fit." },
  { name: "Classic Trench Coat", basePrice: 380, desc: "A double-breasted gabardine trench coat with water-resistant finish, structured storm flaps, and customized horn buttons." }
];

const apparelImages = [
  'https://lh3.googleusercontent.com/aida-public/AB6AXuDtGracFFPljLuslkXHPRKL0I8B4N0eSCaOG-InOEnmJT-DxWu5_yCL7Hjts4W0-fuDTCvjnO7Yy-x7EL8Iqr-8fp2SQ8ajnUk2FyS-GWH5PSF8_AXcGb9n3ZmJz1jsCLHRdjcabINQgPVHo1pEV8YgJ4t0nz76T0vlTjZDm2Sy7BjxBnY-YwhpymhqKSx-XMKogLfEu8-xW1kc9DAnYVmBOKgIVsR3lutcjOAjrIBjJwKA0s1tgVNwG3D2HeBupa2PsLMJYHvSCPPw',
  'https://lh3.googleusercontent.com/aida-public/AB6AXuCsQ7qE2YpS9ei4RDRhSo3nB9N6QChgSDViC3KMsUXGn728dMJue99vws_mK_Hu3vSpSU-rV8HqUOUXj7QhhaUfPl1q7Nc3gkJ2h7uYEAXuBpbejjE_7SWF4Ruh1Hl7KNI9NH28OCCm7RRVwdLHXZnC98vaH0APuHZgsF99VUKCBn_jEEiYU7rj4rutPY6S4ohc_qgcaTVO9vsVEqjx4owVvws89CF3SL4O9YdFDlM7G0RF8cjwI7SAmxupX0mS-ov39nPW3bWSUdFi',
  'https://lh3.googleusercontent.com/aida-public/AB6AXuBxE0vh-t9TPK9VrfCi71bMyZ7p22Z4_vEjHYSdGX34fhlqD_tEtMmd4jSnEt3M9_z0_AzI9Ef6JmoEgk9z_AP1oJqQJlTLmnilDgORfBCXkrldWmRDLJDkH9sU_9ItRiIOfMzUpKX4bFz3eLI34aklVKo3vWog2BUfKLLPzimFNz8R9roaUjF60PWaWDloKTAMTSBuxZCxXaGWrJNNmvnhDWVnr5YkE8Oc8E_GEsL8Ws8n8aMbxJc1hgfo3aZSiGj-yAzaHl4YFC04'
];

const accessoriesBrands = ["Sartorial Co.", "Aura Labs", "Suede & Stitch", "Vanguard Leather", "Classic Gold"];
const accessoriesSubcategories = [
  { name: "Minimalist Leather Cardholder", basePrice: 65, desc: "A slim full-grain cardholder with hand-painted edges and RFID blocking technology to keep card details secure." },
  { name: "Gold-Plated Cufflinks", basePrice: 95, desc: "Elegant cufflinks plated with 18k yellow gold, featuring a sophisticated sandblasted geometric texture." },
  { name: "Full-Grain Leather Belt", basePrice: 85, desc: "A drum-dyed full-grain leather belt decorated with a solid brass brushed buckle, stitched for extreme durability." },
  { name: "Polarized Clubmaster Sunglasses", basePrice: 160, desc: "Classic clubmaster silhouette with polarized high-definition lenses, gold-plated hinges, and acetate frames." },
  { name: "Silk Pocket Square", basePrice: 45, desc: "A pure silk pocket square printed with detailed geometric motifs and hand-rolled edges, ideal for formal wear." },
  { name: "Travel Leather Duffle Bag", basePrice: 420, desc: "An expansive weekend duffle bag made of heavy-duty waxed canvas and full-grain leather accents, designed for luxury travel." }
];

const accessoriesImages = [
  'https://lh3.googleusercontent.com/aida-public/AB6AXuBskoMNk_BDmxI8Z3fhnuC3LEXoYsjTQVWO8tILlU_eKkLdcdtUFAU01WqxhJyRU3-gq931-QGAAT-3LSfCfWVuUylzzjA3Dy61qCLS6MK7lM-LLtY8v3p3XXaH62VHZKkea9-Unbntcbi06ePLlo3D1AAtv7LiXkJzX5ZJxVfBHzpm2uNNOvJthKG9p4dgfyL3iSK6tJG3MIpddfRSYHiwAq0CD8k3mFoTR0jwpKk0YXFEgwVgNDa8dXgCbS4MFMs4PqjJpuCuEBCR',
  'https://lh3.googleusercontent.com/aida-public/AB6AXuAbwp6ClhxLtv5L_mMCIRu5iuJHkyU6ODb7p5VP22l2PuDOYlbqxRG9dL2Gxil8wRm3KgEHeBLeOyGOPSIXmnQtF-f1oQjx2DVoq-MwCuB3Am8D_0obnP0iOMuFChxk1RdLrks1nThEiK6z1iYvyvunG2eFtN_uHVpuBUNbDMRE893tjMk8WJaae8t0zMseaW2O7xgP-SJ9PLihQYCIL_DAQQM2MHggsdAVf_NELh3PBzwk_AClAi3cBeR3_J61Hw1lJTYYWyiMY97L'
];

const electronicsBrands = ["Aura Labs", "Sonic Sound", "Aether Tech", "Helix Electronics", "Quantum Gear"];
const electronicsSubcategories = [
  { name: "Wireless Mechanical Keyboard", basePrice: 189, desc: "A professional low-profile mechanical keyboard with hot-swappable tactile switches and solid aluminum chassis." },
  { name: "Ergonomic Silent Mouse", basePrice: 79, desc: "An ultra-responsive wireless mouse with ergonomic thumb support, high-precision laser sensor, and silent click feedback." },
  { name: "4K Desktop Creator Display", basePrice: 499, desc: "A ultra-wide creator screen with accurate DCI-P3 color reproduction, HDR support, and sleek thin bezel housing." },
  { name: "Fast Charging GaN Hub", basePrice: 59, desc: "A multi-port 100W gallium nitride charger capable of power-delivering fast charges to three devices simultaneously." },
  { name: "Premium Leather Desk Mat", basePrice: 49, desc: "A luxurious water-resistant desk protector crafted with hand-stitched vegan leather and natural cork backing layer." }
];

const electronicsImages = [
  'https://lh3.googleusercontent.com/aida-public/AB6AXuBKzIo8QbZTWBF21pd3gXpiO0B-WbKpre7UhlOqYttJWiH0ifEFTwe8HJ2eAya9xfSl_NjIFVcmVgEz4YJwPgGpx_b7xCuBqXt8f2XWIBk5O4GxGrpsN8bD0qNNTbyC_kijXaZB9oyf1z8i_pfGCyMK1Ys5ab21PTc0WkEWJnRbB_at2tJQNU3jybzezbxGWn4nXIMoT360o88sPbhdKTQLq7D_-56n1YnLTdYyK9rhicteqEkLGiLnG9AAmTieMN6iBlEP8rGhj-ar'
];

const audioBrands = ["Sonic Sound", "Aura Labs", "Vocal Wave", "Soundscape", "Decibel Pro"];
const audioSubcategories = [
  { name: "True Wireless ANC Earbuds", basePrice: 189, desc: "Compact wireless earbuds featuring active noise-cancelling tech, deep acoustic resonance chambers, and IPX7 rating." },
  { name: "Studio Reference Desktop Monitors", basePrice: 320, desc: "Active bookshelf studio monitors with carbon fiber woofers and silk dome tweeters for pristine analog sound." },
  { name: "Portable Waterproof Bluetooth Speaker", basePrice: 129, desc: "A high-fidelity speaker with strong passive bass radiators, offering a robust 20 hours of immersive, clear audio." },
  { name: "USB Condenser Podcast Microphone", basePrice: 149, desc: "A professional studio microphone with variable polar pickup patterns, high-gain pre-amp circuit, and zero-latency monitoring." }
];

const audioImages = [
  'https://lh3.googleusercontent.com/aida-public/AB6AXuD8MocjR1oFsRHbcV4Qaf8_El8Y52nAyPb1z1wmYtxWB2wFN9yu4pEQtFCYaY16-gC94vqpFelEkjzr4urT3rmv5TJlsduju5eTj5PFsQcVfOltteI6lr9HD6b0jhhKqS3bJot837DBS2qe5nXbCYxSb28A0EPIN3s06IKAhaKSP5PQAibRalwRl79BfCpdQgsSWUVvtZLiDcyapNoIFIzoiKB3ZoxH6_eZwCtxt_xJ6q2K3628SFgbfW_dEOVyIJACVVNmdD7cSZfG',
  'https://lh3.googleusercontent.com/aida-public/AB6AXuBrWkUGZWS6AAJ3CIX3uS8g9d_2FzPfPvHA_3_UItZ5ASGcv4D-t2FslT-hQIV9qdBJwJD0t76zSRnht3TYg6kCuR4zTxGKQrR0H1mlb1A_MvrD2yDr6nakGUSG1TCdsey4te2yDFAjESk6bMp0EULso3KCh4NankyiBO0TivoIdwvzTVialutpd-m0_rlxuPFNuQ_PDZ0KTm7c5dTO2QiLZm9YZaqQ29zcSmZ-jS15nnEtExsUFTmzy5rZc8ut9b2FNCxD3PPZI_z-'
];

const smartHomeBrands = ["Aura Labs", "Aether Tech", "Nidus Home", "SmartCore", "Echo Luxe"];
const smartHomeSubcategories = [
  { name: "Smart Filament Vintage Bulb", basePrice: 35, desc: "An antique design Edison bulb equipped with dynamic Wi-Fi ambient dimming, color-temperature settings, and schedules." },
  { name: "Touchless Smart Soap Dispenser", basePrice: 45, desc: "A surgical-grade stainless steel automatic dispenser with rapid infrared sensor and USB rechargeable battery." },
  { name: "Ambient RGB Light Bar Trio", basePrice: 119, desc: "A set of three dynamic light bars synced to sound or music, creating immersive light backdrops for cinema configurations." },
  { name: "Acoustic Air Purifier Pro", basePrice: 249, desc: "A whisper-quiet air purifier featuring medical grade H13 HEPA filters and modern fabric cover aesthetic." }
];

const smartHomeImages = [
  'https://lh3.googleusercontent.com/aida-public/AB6AXuDZwBrxZU_fMFkexwdcFuWfpLk7XbToeGjy6f2xpc1G1ydTM2b8PCLG6VqULCUUlUYytULb2QJPhypE04VyGD6a9ivRMhvh0VUag9J2tDvDneXLKNLlDRS7B-UM6SZSbQ8xOSgL-uEREI7L4VA-EuFXno7GVAzIqxpEENaYLp-5fd2_VoQRNUKimcW07bM9xqUpXzRtH6C4uCfWVvb1Rbc4uZYxifMpP_KBVkG5Ny0TPzQ_vMUKcXyaOpXWLIXlpnPbZC9oCpjYdaEx'
];

function generateProducts(): Product[] {
  const list: Product[] = [...staticProducts];
  const totalNeeded = 505; // Generate enough to clearly exceed 500 beautifully
  let idCounter = 1;

  const categories = ["Apparel", "Accessories", "Electronics", "Audio", "Smart Home"];

  while (list.length < totalNeeded) {
    const cat = categories[list.length % categories.length];
    let sub, brands, images;

    if (cat === "Apparel") {
      sub = apparelSubcategories[idCounter % apparelSubcategories.length];
      brands = apparelBrands;
      images = apparelImages;
    } else if (cat === "Accessories") {
      sub = accessoriesSubcategories[idCounter % accessoriesSubcategories.length];
      brands = accessoriesBrands;
      images = accessoriesImages;
    } else if (cat === "Electronics") {
      sub = electronicsSubcategories[idCounter % electronicsSubcategories.length];
      brands = electronicsBrands;
      images = electronicsImages;
    } else if (cat === "Audio") {
      sub = audioSubcategories[idCounter % audioSubcategories.length];
      brands = audioBrands;
      images = audioImages;
    } else {
      sub = smartHomeSubcategories[idCounter % smartHomeSubcategories.length];
      brands = smartHomeBrands;
      images = smartHomeImages;
    }

    const brand = brands[idCounter % brands.length];
    const image = images[idCounter % images.length];

    // Create unique product names
    const years = [2024, 2025, 2026];
    const year = years[idCounter % years.length];
    const series = ["Signature", "Elite", "Pro", "Classic", "Avant-Garde", "Modular"][idCounter % 6];
    const productName = `${series} ${sub.name} (${year})`;

    const price = Math.round(sub.basePrice * (0.85 + (idCounter % 4) * 0.1));
    const hasDiscount = idCounter % 5 === 0;
    const discountVal = hasDiscount ? `-${10 + (idCounter % 4) * 5}%` : undefined;
    const originalPrice = hasDiscount ? Math.round(price / (1 - (10 + (idCounter % 4) * 5) / 100)) : undefined;

    const colors = [
      [{ name: "Charcoal", hex: "#1C2024" }, { name: "Navy", hex: "#1F3A60" }],
      [{ name: "Matte Black", hex: "#111111" }, { name: "Slate", hex: "#555555" }],
      [{ name: "Camel", hex: "#A89F91" }, { name: "Ivory", hex: "#F5F5F0" }],
      [{ name: "Emerald", hex: "#0F5257" }, { name: "Gold", hex: "#D4AF37" }]
    ][idCounter % 4];

    const sizes = cat === "Apparel"
      ? ["S", "M", "L", "XL"]
      : cat === "Accessories"
      ? ["One Size", "Adjustable"]
      : ["Default"];

    const rating = parseFloat((4.3 + (idCounter % 8) * 0.1).toFixed(1));
    const reviewsCount = 15 + (idCounter * 9) % 310;

    const isProductOutOfStock = idCounter % 15 === 0;
    const stockQuantity = isProductOutOfStock ? 0 : (5 + (idCounter * 7) % 35);

    list.push({
      id: `gen-prod-${idCounter}`,
      name: productName,
      brand: brand,
      category: cat,
      price: price,
      originalPrice: originalPrice,
      discount: discountVal,
      rating: rating,
      reviewsCount: reviewsCount,
      description: `${sub.desc} Handcrafted for the sophisticated lifestyle as part of the limited ${series} ${year} collection. Engineered with premium raw material, featuring an optimized low environmental footprint.`,
      image: image,
      images: [image],
      colors: colors,
      sizes: sizes,
      specs: [
        `Premium Grade ${brand} Certified`,
        `Includes 1-Year LUXE Official Warranty`,
        `Eco-conscious materials and stitching`
      ],
      inStock: !isProductOutOfStock,
      stockCount: stockQuantity
    });

    idCounter++;
  }

  return list;
}

export const productsByClass = generateProducts();
export const products = productsByClass;
