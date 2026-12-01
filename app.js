// Catálogo Mestre Completo Expandido (Hortifrúti 40+, Carnes e Frangos 25+, Higiene 16+, Básicos 20+, Laticínios 14+, Limpeza 12+, Padaria 7+)
const CATALOGO_PADRAO_EXPANDIDO = [
  { id: 'h_batata', nome: 'Batata Inglesa Lisa Especial (kg)', categoria: 'Hortifrúti', icone: 'batata', precoMedioDF: 5.80, ultimoPreco: 5.80, dataUltimoPreco: '2026-08-28' },
  { id: 'h_batatadoce', nome: 'Batata Doce Roxa (kg)', categoria: 'Hortifrúti', icone: 'legumes', precoMedioDF: 4.90, ultimoPreco: 4.90, dataUltimoPreco: '2026-08-28' },
  { id: 'h_baroa', nome: 'Batata Baroa / Mandioquinha (kg)', categoria: 'Hortifrúti', icone: 'legumes', precoMedioDF: 12.90, ultimoPreco: 12.90, dataUltimoPreco: '2026-08-28' },
  { id: 'h_cenoura', nome: 'Cenoura Especial Selecionada (kg)', categoria: 'Hortifrúti', icone: 'legumes', precoMedioDF: 4.50, ultimoPreco: 4.50, dataUltimoPreco: '2026-08-28' },
  { id: 'h_beterraba', nome: 'Beterraba Fresca Selecionada (kg)', categoria: 'Hortifrúti', icone: 'legumes', precoMedioDF: 4.20, ultimoPreco: 4.20, dataUltimoPreco: '2026-08-28' },
  { id: 'h_tomate_ita', nome: 'Tomate Italiano Especial (kg)', categoria: 'Hortifrúti', icone: 'tomate', precoMedioDF: 6.90, ultimoPreco: 6.90, dataUltimoPreco: '2026-08-28' },
  { id: 'h_tomate_sal', nome: 'Tomate Salada Longa Vida (kg)', categoria: 'Hortifrúti', icone: 'tomate', precoMedioDF: 6.50, ultimoPreco: 6.50, dataUltimoPreco: '2026-08-28' },
  { id: 'h_cebola_br', nome: 'Cebola Branca Nacional (kg)', categoria: 'Hortifrúti', icone: 'cebola', precoMedioDF: 4.90, ultimoPreco: 4.90, dataUltimoPreco: '2026-08-28' },
  { id: 'h_cebola_rx', nome: 'Cebola Roxa Selecionada (kg)', categoria: 'Hortifrúti', icone: 'cebola', precoMedioDF: 6.90, ultimoPreco: 6.90, dataUltimoPreco: '2026-08-28' },
  { id: 'h_alho', nome: 'Alho Roxo Nobre (kg)', categoria: 'Hortifrúti', icone: 'alho', precoMedioDF: 28.00, ultimoPreco: 28.00, dataUltimoPreco: '2026-08-28' },
  { id: 'h_alface_cresp', nome: 'Alface Crespa Hidropônica (Maço)', categoria: 'Hortifrúti', icone: 'folhas', precoMedioDF: 3.50, ultimoPreco: 3.50, dataUltimoPreco: '2026-08-28' },
  { id: 'h_alface_amer', nome: 'Alface Americana Crocante (Unidade)', categoria: 'Hortifrúti', icone: 'folhas', precoMedioDF: 4.20, ultimoPreco: 4.20, dataUltimoPreco: '2026-08-28' },
  { id: 'h_couve', nome: 'Couve Manteiga Fresca (Maço)', categoria: 'Hortifrúti', icone: 'folhas', precoMedioDF: 3.00, ultimoPreco: 3.00, dataUltimoPreco: '2026-08-28' },
  { id: 'h_espinafre', nome: 'Espinafre Fresco Selecionado (Maço)', categoria: 'Hortifrúti', icone: 'folhas', precoMedioDF: 3.80, ultimoPreco: 3.80, dataUltimoPreco: '2026-08-28' },
  { id: 'h_rucula', nome: 'Rúcula Hidropônica Fresca (Maço)', categoria: 'Hortifrúti', icone: 'folhas', precoMedioDF: 3.50, ultimoPreco: 3.50, dataUltimoPreco: '2026-08-28' },
  { id: 'h_abobrinha', nome: 'Abobrinha Verde Italiana (kg)', categoria: 'Hortifrúti', icone: 'legumes', precoMedioDF: 4.50, ultimoPreco: 4.50, dataUltimoPreco: '2026-08-28' },
  { id: 'h_berinjela', nome: 'Berinjela Fresca (kg)', categoria: 'Hortifrúti', icone: 'legumes', precoMedioDF: 4.80, ultimoPreco: 4.80, dataUltimoPreco: '2026-08-28' },
  { id: 'h_chuchu', nome: 'Chuchu Verde Especial (kg)', categoria: 'Hortifrúti', icone: 'legumes', precoMedioDF: 3.50, ultimoPreco: 3.50, dataUltimoPreco: '2026-08-28' },
  { id: 'h_pepino', nome: 'Pepino Japonês (kg)', categoria: 'Hortifrúti', icone: 'legumes', precoMedioDF: 4.90, ultimoPreco: 4.90, dataUltimoPreco: '2026-08-28' },
  { id: 'h_pimentao_vd', nome: 'Pimentão Verde Fresco (kg)', categoria: 'Hortifrúti', icone: 'legumes', precoMedioDF: 6.50, ultimoPreco: 6.50, dataUltimoPreco: '2026-08-28' },
  { id: 'h_pimentao_col', nome: 'Pimentão Vermelho / Amarelo (kg)', categoria: 'Hortifrúti', icone: 'legumes', precoMedioDF: 14.90, ultimoPreco: 14.90, dataUltimoPreco: '2026-08-28' },
  { id: 'h_mandioca', nome: 'Mandioca / Aipim Descascado (kg)', categoria: 'Hortifrúti', icone: 'legumes', precoMedioDF: 5.90, ultimoPreco: 5.90, dataUltimoPreco: '2026-08-28' },
  { id: 'h_quiabo', nome: 'Quiabo Fresco (kg)', categoria: 'Hortifrúti', icone: 'legumes', precoMedioDF: 7.90, ultimoPreco: 7.90, dataUltimoPreco: '2026-08-28' },
  { id: 'h_abobora', nome: 'Abóbora Cabotiá / Japonesa (kg)', categoria: 'Hortifrúti', icone: 'legumes', precoMedioDF: 3.90, ultimoPreco: 3.90, dataUltimoPreco: '2026-08-28' },
  { id: 'h_vagem', nome: 'Vagem Macarrão Fresca (kg)', categoria: 'Hortifrúti', icone: 'legumes', precoMedioDF: 9.90, ultimoPreco: 9.90, dataUltimoPreco: '2026-08-28' },
  { id: 'h_cheiro_verde', nome: 'Cheiro Verde (Coentro e Cebolinha) (Maço)', categoria: 'Hortifrúti', icone: 'folhas', precoMedioDF: 2.50, ultimoPreco: 2.50, dataUltimoPreco: '2026-08-28' },
  { id: 'h_banana_prata', nome: 'Banana Prata Selecionada (kg)', categoria: 'Hortifrúti', icone: 'banana', precoMedioDF: 5.90, ultimoPreco: 5.90, dataUltimoPreco: '2026-08-28' },
  { id: 'h_banana_nanica', nome: 'Banana Nanica / Caturra (kg)', categoria: 'Hortifrúti', icone: 'banana', precoMedioDF: 4.90, ultimoPreco: 4.90, dataUltimoPreco: '2026-08-28' },
  { id: 'h_maca_gala', nome: 'Maçã Nacional Gala (kg)', categoria: 'Hortifrúti', icone: 'fruta', precoMedioDF: 9.90, ultimoPreco: 9.90, dataUltimoPreco: '2026-08-28' },
  { id: 'h_maca_fuji', nome: 'Maçã Verde / Fuji (kg)', categoria: 'Hortifrúti', icone: 'fruta', precoMedioDF: 11.90, ultimoPreco: 11.90, dataUltimoPreco: '2026-08-28' },
  { id: 'h_mamao', nome: 'Mamão Papaia Doce (Unidade)', categoria: 'Hortifrúti', icone: 'fruta', precoMedioDF: 4.50, ultimoPreco: 4.50, dataUltimoPreco: '2026-08-28' },
  { id: 'h_laranja', nome: 'Laranja Pêra Doce (kg)', categoria: 'Hortifrúti', icone: 'fruta', precoMedioDF: 4.80, ultimoPreco: 4.80, dataUltimoPreco: '2026-08-28' },
  { id: 'h_limao', nome: 'Limão Taiti Fresco (kg)', categoria: 'Hortifrúti', icone: 'fruta', precoMedioDF: 4.20, ultimoPreco: 4.20, dataUltimoPreco: '2026-08-28' },
  { id: 'h_abacaxi', nome: 'Abacaxi Pérola Doce (Unidade)', categoria: 'Hortifrúti', icone: 'fruta', precoMedioDF: 6.90, ultimoPreco: 6.90, dataUltimoPreco: '2026-08-28' },
  { id: 'h_melancia', nome: 'Melancia Fatiada / Inteira (kg)', categoria: 'Hortifrúti', icone: 'fruta', precoMedioDF: 2.90, ultimoPreco: 2.90, dataUltimoPreco: '2026-08-28' },
  { id: 'h_melao', nome: 'Melão Amarelo Selecionado (kg)', categoria: 'Hortifrúti', icone: 'fruta', precoMedioDF: 5.90, ultimoPreco: 5.90, dataUltimoPreco: '2026-08-28' },
  { id: 'h_uva', nome: 'Uva Thompson sem Semente (500g)', categoria: 'Hortifrúti', icone: 'fruta', precoMedioDF: 8.90, ultimoPreco: 8.90, dataUltimoPreco: '2026-08-28' },
  { id: 'h_morango', nome: 'Morango Fresco Selecionado (Bandeja 250g)', categoria: 'Hortifrúti', icone: 'fruta', precoMedioDF: 7.90, ultimoPreco: 7.90, dataUltimoPreco: '2026-08-28' },
  { id: 'h_abacate', nome: 'Abacate Manteiga Macio (kg)', categoria: 'Hortifrúti', icone: 'fruta', precoMedioDF: 6.50, ultimoPreco: 6.50, dataUltimoPreco: '2026-08-28' },
  { id: 'h_manga', nome: 'Manga Palmer Doce (kg)', categoria: 'Hortifrúti', icone: 'fruta', precoMedioDF: 5.90, ultimoPreco: 5.90, dataUltimoPreco: '2026-08-28' },
  { id: 'h_maracuja', nome: 'Maracujá Azedo (kg)', categoria: 'Hortifrúti', icone: 'fruta', precoMedioDF: 9.90, ultimoPreco: 9.90, dataUltimoPreco: '2026-08-28' },
  { id: 'c_contrafile', nome: 'Carne Bife Contra-Filé Bovino (kg)', categoria: 'Carnes e Proteínas', icone: 'carne', precoMedioDF: 39.90, ultimoPreco: 39.90, dataUltimoPreco: '2026-08-25' },
  { id: 'c_alcatra', nome: 'Carne Alcatra Bovina Selecionada (kg)', categoria: 'Carnes e Proteínas', icone: 'carne', precoMedioDF: 39.90, ultimoPreco: 39.90, dataUltimoPreco: '2026-08-25' },
  { id: 'c_picanha', nome: 'Carne Picanha Bovina Especial (kg)', categoria: 'Carnes e Proteínas', icone: 'carne', precoMedioDF: 64.90, ultimoPreco: 64.90, dataUltimoPreco: '2026-08-25' },
  { id: 'c_patinho', nome: 'Carne Moída de Patinho de 1ª (kg)', categoria: 'Carnes e Proteínas', icone: 'carne', precoMedioDF: 35.90, ultimoPreco: 35.90, dataUltimoPreco: '2026-08-25' },
  { id: 'c_acem_moido', nome: 'Carne Moída de Acém de 2ª (kg)', categoria: 'Carnes e Proteínas', icone: 'carne', precoMedioDF: 29.90, ultimoPreco: 29.90, dataUltimoPreco: '2026-08-25' },
  { id: 'c_costela', nome: 'Costela Bovina em Tiras / Janela (kg)', categoria: 'Carnes e Proteínas', icone: 'costela', precoMedioDF: 24.90, ultimoPreco: 24.90, dataUltimoPreco: '2026-08-25' },
  { id: 'c_musculo', nome: 'Músculo Bovino em Pedaços (kg)', categoria: 'Carnes e Proteínas', icone: 'carne', precoMedioDF: 27.90, ultimoPreco: 27.90, dataUltimoPreco: '2026-08-25' },
  { id: 'c_fraldinha', nome: 'Fraldinha Bovina para Grelhar (kg)', categoria: 'Carnes e Proteínas', icone: 'carne', precoMedioDF: 34.90, ultimoPreco: 34.90, dataUltimoPreco: '2026-08-25' },
  { id: 'c_maminha', nome: 'Maminha Bovina Macia (kg)', categoria: 'Carnes e Proteínas', icone: 'carne', precoMedioDF: 38.90, ultimoPreco: 38.90, dataUltimoPreco: '2026-08-25' },
  { id: 'c_cupim', nome: 'Cupim Bovino Macio (kg)', categoria: 'Carnes e Proteínas', icone: 'carne', precoMedioDF: 36.90, ultimoPreco: 36.90, dataUltimoPreco: '2026-08-25' },
  { id: 'c_lagarto', nome: 'Lagarto Bovino / Paulista (kg)', categoria: 'Carnes e Proteínas', icone: 'carne', precoMedioDF: 33.90, ultimoPreco: 33.90, dataUltimoPreco: '2026-08-25' },
  { id: 'c_acem_cubos', nome: 'Acém Bovino em Cubos para Panela (kg)', categoria: 'Carnes e Proteínas', icone: 'carne', precoMedioDF: 28.90, ultimoPreco: 28.90, dataUltimoPreco: '2026-08-25' },
  { id: 'c_calabresa', nome: 'Linguiça Calabresa Defumada (kg)', categoria: 'Carnes e Proteínas', icone: 'linguica', precoMedioDF: 22.90, ultimoPreco: 22.90, dataUltimoPreco: '2026-08-25' },
  { id: 'c_toscana', nome: 'Linguiça Toscana para Churrasco (kg)', categoria: 'Carnes e Proteínas', icone: 'linguica', precoMedioDF: 19.90, ultimoPreco: 19.90, dataUltimoPreco: '2026-08-25' },
  { id: 'c_tilapia', nome: 'Filé de Tilápia Congelado (800g)', categoria: 'Carnes e Proteínas', icone: 'peixe', precoMedioDF: 31.90, ultimoPreco: 31.90, dataUltimoPreco: '2026-08-20' },
  { id: 'c_carne_seca', nome: 'Carne de Sol / Carne Seca (kg)', categoria: 'Carnes e Proteínas', icone: 'carne', precoMedioDF: 42.90, ultimoPreco: 42.90, dataUltimoPreco: '2026-08-20' },
  { id: 'f_peito_osso', nome: 'Peito de Frango sem Osso e Pele (kg)', categoria: 'Carnes e Proteínas', icone: 'frango', precoMedioDF: 17.90, ultimoPreco: 17.90, dataUltimoPreco: '2026-08-25' },
  { id: 'f_sassami', nome: 'Filé de Peito / Sassami de Frango (1kg)', categoria: 'Carnes e Proteínas', icone: 'frango', precoMedioDF: 18.50, ultimoPreco: 18.50, dataUltimoPreco: '2026-08-25' },
  { id: 'f_coxa_sobre', nome: 'Coxa e Sobrecoxa de Frango Resfriada (kg)', categoria: 'Carnes e Proteínas', icone: 'frango', precoMedioDF: 11.90, ultimoPreco: 11.90, dataUltimoPreco: '2026-08-25' },
  { id: 'f_asinha', nome: 'Asinha de Frango / Meio da Asa (Tulipa) (kg)', categoria: 'Carnes e Proteínas', icone: 'frango', precoMedioDF: 21.90, ultimoPreco: 21.90, dataUltimoPreco: '2026-08-25' },
  { id: 'f_coxinha_asa', nome: 'Coxinha da Asa de Frango (Drumet) (kg)', categoria: 'Carnes e Proteínas', icone: 'frango', precoMedioDF: 14.90, ultimoPreco: 14.90, dataUltimoPreco: '2026-08-25' },
  { id: 'f_passarinho', nome: 'Frango a Passarinho Congelado (1kg)', categoria: 'Carnes e Proteínas', icone: 'frango', precoMedioDF: 13.50, ultimoPreco: 13.50, dataUltimoPreco: '2026-08-25' },
  { id: 'f_coracao', nome: 'Coração de Frango para Grelhar (1kg)', categoria: 'Carnes e Proteínas', icone: 'frango', precoMedioDF: 28.90, ultimoPreco: 28.90, dataUltimoPreco: '2026-08-25' },
  { id: 'f_moela', nome: 'Moela de Frango Limpa (1kg)', categoria: 'Carnes e Proteínas', icone: 'frango', precoMedioDF: 10.90, ultimoPreco: 10.90, dataUltimoPreco: '2026-08-25' },
  { id: 'f_inteiro', nome: 'Frango Inteiro Resfriado (kg)', categoria: 'Carnes e Proteínas', icone: 'frango', precoMedioDF: 9.90, ultimoPreco: 9.90, dataUltimoPreco: '2026-08-25' },
  { id: 'hig_papel_dup', nome: 'Papel Higiênico Folha Dupla (Pacote c/ 12)', categoria: 'Higiene', icone: 'papel', precoMedioDF: 17.90, ultimoPreco: 17.90, dataUltimoPreco: '2026-08-15' },
  { id: 'hig_papel_trip', nome: 'Papel Higiênico Folha Tripla (Pacote c/ 12)', categoria: 'Higiene', icone: 'papel', precoMedioDF: 23.90, ultimoPreco: 23.90, dataUltimoPreco: '2026-08-15' },
  { id: 'hig_creme_dent', nome: 'Creme Dental Proteção Anticáries (90g)', categoria: 'Higiene', icone: 'dente', precoMedioDF: 4.90, ultimoPreco: 4.90, dataUltimoPreco: '2026-08-15' },
  { id: 'hig_creme_sens', nome: 'Creme Dental Branqueador / Sensitive (90g)', categoria: 'Higiene', icone: 'dente', precoMedioDF: 7.90, ultimoPreco: 7.90, dataUltimoPreco: '2026-08-15' },
  { id: 'hig_fio_dent', nome: 'Fio Dental com Cera Menta (50m)', categoria: 'Higiene', icone: 'fiodental', precoMedioDF: 9.90, ultimoPreco: 9.90, dataUltimoPreco: '2026-08-15' },
  { id: 'hig_enxaguante', nome: 'Enxaguante Bucal Antisséptico (500ml)', categoria: 'Higiene', icone: 'dente', precoMedioDF: 18.90, ultimoPreco: 18.90, dataUltimoPreco: '2026-08-15' },
  { id: 'hig_sab_barra', nome: 'Sabonete em Barra Hidratante (90g)', categoria: 'Higiene', icone: 'sabonete', precoMedioDF: 2.60, ultimoPreco: 2.60, dataUltimoPreco: '2026-08-15' },
  { id: 'hig_sab_liq', nome: 'Sabonete Líquido para Mãos (250ml)', categoria: 'Higiene', icone: 'sabonete', precoMedioDF: 7.90, ultimoPreco: 7.90, dataUltimoPreco: '2026-08-15' },
  { id: 'hig_shampoo', nome: 'Shampoo Tradicional / Cuidados Diários (400ml)', categoria: 'Higiene', icone: 'shampoo', precoMedioDF: 16.90, ultimoPreco: 16.90, dataUltimoPreco: '2026-08-15' },
  { id: 'hig_condic', nome: 'Condicionador Capilar Hidratante (400ml)', categoria: 'Higiene', icone: 'shampoo', precoMedioDF: 18.50, ultimoPreco: 18.50, dataUltimoPreco: '2026-08-15' },
  { id: 'hig_desod_roll', nome: 'Desodorante Roll-on / Antitranspirante (50ml)', categoria: 'Higiene', icone: 'sabonete', precoMedioDF: 8.90, ultimoPreco: 8.90, dataUltimoPreco: '2026-08-15' },
  { id: 'hig_desod_aero', nome: 'Desodorante Aerosol / Spray Seco (150ml)', categoria: 'Higiene', icone: 'sabonete', precoMedioDF: 14.90, ultimoPreco: 14.90, dataUltimoPreco: '2026-08-15' },
  { id: 'hig_cotonetes', nome: 'Cotonetes / Hastes Flexíveis (Caixa c/ 75)', categoria: 'Higiene', icone: 'dente', precoMedioDF: 4.20, ultimoPreco: 4.20, dataUltimoPreco: '2026-08-15' },
  { id: 'hig_escova_dent', nome: 'Escova Dental Macia Cerdas Finas (Unidade)', categoria: 'Higiene', icone: 'dente', precoMedioDF: 8.50, ultimoPreco: 8.50, dataUltimoPreco: '2026-08-15' },
  { id: 'hig_barbear', nome: 'Aparelho de Barbear Descartável (Cartela c/ 2)', categoria: 'Higiene', icone: 'dente', precoMedioDF: 6.50, ultimoPreco: 6.50, dataUltimoPreco: '2026-08-15' },
  { id: 'hig_absorvente', nome: 'Absorvente Higiênico com Abas (Pacote c/ 8)', categoria: 'Higiene', icone: 'sabonete', precoMedioDF: 6.20, ultimoPreco: 6.20, dataUltimoPreco: '2026-08-15' },
  { id: 'b_arroz_5kg', nome: 'Arroz Branco Tipo 1 (Pacote 5kg)', categoria: 'Básicos e Grãos', icone: 'arroz', precoMedioDF: 22.90, ultimoPreco: 22.90, dataUltimoPreco: '2026-09-09' },
  { id: 'b_arroz_parb', nome: 'Arroz Parboilizado Tipo 1 (Pacote 5kg)', categoria: 'Básicos e Grãos', icone: 'arroz_parboilizado', precoMedioDF: 24.50, ultimoPreco: 24.50, dataUltimoPreco: '2026-09-09' },
  { id: 'b_arroz_int', nome: 'Arroz Integral Selecionado (1kg)', categoria: 'Básicos e Grãos', icone: 'arroz_integral', precoMedioDF: 7.90, ultimoPreco: 7.90, dataUltimoPreco: '2026-09-09' },
  { id: 'b_feijao_car', nome: 'Feijão Carioca Novo Tipo 1 (1kg)', categoria: 'Básicos e Grãos', icone: 'feijao', precoMedioDF: 7.49, ultimoPreco: 7.49, dataUltimoPreco: '2026-09-09' },
  { id: 'b_feijao_pt', nome: 'Feijão Preto Tipo 1 (1kg)', categoria: 'Básicos e Grãos', icone: 'feijao_preto', precoMedioDF: 8.90, ultimoPreco: 8.90, dataUltimoPreco: '2026-09-09' },
  { id: 'b_acucar_cris', nome: 'Açúcar Cristal Especial (5kg)', categoria: 'Básicos e Grãos', icone: 'acucar', precoMedioDF: 15.90, ultimoPreco: 15.90, dataUltimoPreco: '2026-08-15' },
  { id: 'b_acucar_ref', nome: 'Açúcar Refinado (1kg)', categoria: 'Básicos e Grãos', icone: 'acucar', precoMedioDF: 4.20, ultimoPreco: 4.20, dataUltimoPreco: '2026-08-15' },
  { id: 'b_oleo_soja', nome: 'Óleo de Soja Refinado (Garrafa 900ml)', categoria: 'Básicos e Grãos', icone: 'oleo', precoMedioDF: 5.85, ultimoPreco: 5.85, dataUltimoPreco: '2026-08-20' },
  { id: 'b_azeite', nome: 'Azeite de Oliva Extra Virgem (Vidro 500ml)', categoria: 'Básicos e Grãos', icone: 'oleo', precoMedioDF: 34.90, ultimoPreco: 34.90, dataUltimoPreco: '2026-08-10' },
  { id: 'b_cafe', nome: 'Café Torrado e Moído Tradicional (500g)', categoria: 'Básicos e Grãos', icone: 'cafe', precoMedioDF: 17.60, ultimoPreco: 17.60, dataUltimoPreco: '2026-08-10' },
  { id: 'b_cafe_soluvel', nome: 'Café Solúvel / Granulado Tradicional (Pote 100g)', categoria: 'Básicos e Grãos', icone: 'cafe', precoMedioDF: 11.90, ultimoPreco: 11.90, dataUltimoPreco: '2026-08-10' },
  { id: 'b_macarrao_esp', nome: 'Macarrão Espaguete com Ovos (500g)', categoria: 'Básicos e Grãos', icone: 'macarrao', precoMedioDF: 4.10, ultimoPreco: 4.10, dataUltimoPreco: '2026-08-10' },
  { id: 'b_macarrao_par', nome: 'Macarrão Parafuso / Pena (500g)', categoria: 'Básicos e Grãos', icone: 'macarrao', precoMedioDF: 4.20, ultimoPreco: 4.20, dataUltimoPreco: '2026-08-10' },
  { id: 'b_sal_ref', nome: 'Sal Refinado Iodado (1kg)', categoria: 'Básicos e Grãos', icone: 'sal', precoMedioDF: 2.80, ultimoPreco: 2.80, dataUltimoPreco: '2026-07-30' },
  { id: 'b_sal_grosso', nome: 'Sal Grosso para Churrasco (1kg)', categoria: 'Básicos e Grãos', icone: 'sal', precoMedioDF: 3.50, ultimoPreco: 3.50, dataUltimoPreco: '2026-07-30' },
  { id: 'b_farinha_trigo', nome: 'Farinha de Trigo Tipo 1 sem Fermento (1kg)', categoria: 'Básicos e Grãos', icone: 'farinha', precoMedioDF: 4.99, ultimoPreco: 4.99, dataUltimoPreco: '2026-08-05' },
  { id: 'b_farinha_mand', nome: 'Farinha de Mandioca Torrada / Branca (1kg)', categoria: 'Básicos e Grãos', icone: 'farinha', precoMedioDF: 5.20, ultimoPreco: 5.20, dataUltimoPreco: '2026-08-05' },
  { id: 'b_fuba', nome: 'Fubá Mimoso / Milharina (1kg)', categoria: 'Básicos e Grãos', icone: 'farinha', precoMedioDF: 3.90, ultimoPreco: 3.90, dataUltimoPreco: '2026-08-05' },
  { id: 'b_pipoca', nome: 'Milho para Pipoca Especial (500g)', categoria: 'Básicos e Grãos', icone: 'farinha', precoMedioDF: 4.50, ultimoPreco: 4.50, dataUltimoPreco: '2026-08-05' },
  { id: 'b_achoc_nescau', nome: 'Achocolatado em Pó Nescau 2.0 (370g / 400g)', categoria: 'Básicos e Grãos', icone: 'achocolatado', marca: 'Nescau', precoMedioDF: 8.90, ultimoPreco: 8.90, dataUltimoPreco: '2026-08-28' },
  { id: 'b_achoc_toddy', nome: 'Achocolatado em Pó Toddy Original (370g / 400g)', categoria: 'Básicos e Grãos', icone: 'achocolatado', marca: 'Toddy', precoMedioDF: 8.49, ultimoPreco: 8.49, dataUltimoPreco: '2026-08-28' },
  { id: 'b_achoc_tody', nome: 'Achocolatado Toddy / Tody (370g / 400g)', categoria: 'Básicos e Grãos', icone: 'achocolatado', marca: 'Toddy', precoMedioDF: 8.49, ultimoPreco: 8.49, dataUltimoPreco: '2026-08-28' },
  { id: 'b_extrato_tomate', nome: 'Extrato de Tomate Concentrado (340g)', categoria: 'Básicos e Grãos', icone: 'tomate', precoMedioDF: 4.50, ultimoPreco: 4.50, dataUltimoPreco: '2026-08-28' },
  { id: 'l_leite_int', nome: 'Leite Integral UHT (Caixa 1L)', categoria: 'Laticínios e Frios', icone: 'leite', precoMedioDF: 4.49, ultimoPreco: 4.49, dataUltimoPreco: '2026-08-28' },
  { id: 'l_leite_desn', nome: 'Leite Desnatado / Semidesnatado (1L)', categoria: 'Laticínios e Frios', icone: 'leite', precoMedioDF: 4.89, ultimoPreco: 4.89, dataUltimoPreco: '2026-08-28' },
  { id: 'l_leite_lac', nome: 'Leite Zero Lactose (1L)', categoria: 'Laticínios e Frios', icone: 'leite', precoMedioDF: 5.40, ultimoPreco: 5.40, dataUltimoPreco: '2026-08-28' },
  { id: 'l_ovos_30', nome: 'Ovos Brancos / Vermelhos (Cartela c/ 30)', categoria: 'Laticínios e Frios', icone: 'ovos', precoMedioDF: 16.90, ultimoPreco: 16.90, dataUltimoPreco: '2026-08-28' },
  { id: 'l_ovos_caipira', nome: 'Ovos Caipiras Selecionados (Dúzia)', categoria: 'Laticínios e Frios', icone: 'ovos', precoMedioDF: 12.90, ultimoPreco: 12.90, dataUltimoPreco: '2026-08-28' },
  { id: 'l_mussarela', nome: 'Queijo Mussarela Fatiado (500g)', categoria: 'Laticínios e Frios', icone: 'queijo', precoMedioDF: 19.90, ultimoPreco: 19.90, dataUltimoPreco: '2026-08-28' },
  { id: 'l_queijo_prato', nome: 'Queijo Prato Fatiado (kg)', categoria: 'Laticínios e Frios', icone: 'queijo', precoMedioDF: 45.00, ultimoPreco: 45.00, dataUltimoPreco: '2026-08-25' },
  { id: 'l_queijo_minas', nome: 'Queijo Minas Frescal / Meia Cura (Peça)', categoria: 'Laticínios e Frios', icone: 'queijo', precoMedioDF: 24.50, ultimoPreco: 24.50, dataUltimoPreco: '2026-08-25' },
  { id: 'l_manteiga', nome: 'Manteiga com Sal (Pote 200g)', categoria: 'Laticínios e Frios', icone: 'manteiga', precoMedioDF: 10.90, ultimoPreco: 10.90, dataUltimoPreco: '2026-08-15' },
  { id: 'l_requeijao', nome: 'Requeijão Cremoso Tradicional (Copo 200g)', categoria: 'Laticínios e Frios', icone: 'manteiga', precoMedioDF: 7.90, ultimoPreco: 7.90, dataUltimoPreco: '2026-08-20' },
  { id: 'l_iogurte', nome: 'Iogurte Natural / Frutas (Bandeja c/ 6)', categoria: 'Laticínios e Frios', icone: 'iogurte', precoMedioDF: 8.90, ultimoPreco: 8.90, dataUltimoPreco: '2026-08-20' },
  { id: 'l_presunto', nome: 'Presunto Cozido Fatiado (kg)', categoria: 'Laticínios e Frios', icone: 'carne', precoMedioDF: 26.90, ultimoPreco: 26.90, dataUltimoPreco: '2026-08-25' },
  { id: 'l_creme_leite', nome: 'Creme de Leite UHT (Caixinha 200g)', categoria: 'Laticínios e Frios', icone: 'leite', precoMedioDF: 3.60, ultimoPreco: 3.60, dataUltimoPreco: '2026-08-20' },
  { id: 'l_leite_cond', nome: 'Leite Condensado Semidesnatado (Caixa 395g)', categoria: 'Laticínios e Frios', icone: 'leite', precoMedioDF: 5.80, ultimoPreco: 5.80, dataUltimoPreco: '2026-08-20' },
  { id: 'limp_detergente', nome: 'Detergente Líquido Lava-Louças (500ml)', categoria: 'Limpeza', icone: 'detergente', precoMedioDF: 2.15, ultimoPreco: 2.15, dataUltimoPreco: '2026-08-15' },
  { id: 'limp_amaciante', nome: 'Amaciante Concentrado para Roupas (1.5L)', categoria: 'Limpeza', icone: 'amaciante', precoMedioDF: 16.20, ultimoPreco: 16.20, dataUltimoPreco: '2026-08-15' },
  { id: 'limp_sabao', nome: 'Sabão em Pó / Líquido Lava-Roupas (2kg)', categoria: 'Limpeza', icone: 'sabao', precoMedioDF: 22.90, ultimoPreco: 22.90, dataUltimoPreco: '2026-08-15' },
  { id: 'limp_qboa', nome: 'Água Sanitária / Qboa Cloro Ativo (2L)', categoria: 'Limpeza', icone: 'sanitaria', precoMedioDF: 4.80, ultimoPreco: 4.80, dataUltimoPreco: '2026-08-15' },
  { id: 'limp_desinfet', nome: 'Desinfetante Perfumado Multiuso (2L)', categoria: 'Limpeza', icone: 'desinfetante', precoMedioDF: 8.90, ultimoPreco: 8.90, dataUltimoPreco: '2026-08-15' },
  { id: 'limp_veja', nome: 'Limpador Multiuso Veja / Similar (500ml)', categoria: 'Limpeza', icone: 'detergente', precoMedioDF: 4.50, ultimoPreco: 4.50, dataUltimoPreco: '2026-08-15' },
  { id: 'limp_alcool', nome: 'Álcool 70% Líquido / Desinfetante (1L)', categoria: 'Limpeza', icone: 'sanitaria', precoMedioDF: 6.90, ultimoPreco: 6.90, dataUltimoPreco: '2026-08-15' },
  { id: 'limp_esponja', nome: 'Esponja Dupla Face Multiuso (Pacote c/ 4)', categoria: 'Limpeza', icone: 'detergente', precoMedioDF: 4.80, ultimoPreco: 4.80, dataUltimoPreco: '2026-08-15' },
  { id: 'limp_bombril', nome: 'Lã de Aço / Bombril (Pacote c/ 8)', categoria: 'Limpeza', icone: 'sabao', precoMedioDF: 2.90, ultimoPreco: 2.90, dataUltimoPreco: '2026-08-15' },
  { id: 'limp_saco_lixo', nome: 'Saco de Lixo Reforçado 50L (Rolo c/ 30)', categoria: 'Limpeza', icone: 'sanitaria', precoMedioDF: 12.90, ultimoPreco: 12.90, dataUltimoPreco: '2026-08-15' },
  { id: 'limp_papel_toalha', nome: 'Papel Toalha de Cozinha (Pacote c/ 2)', categoria: 'Limpeza', icone: 'papel', precoMedioDF: 5.90, ultimoPreco: 5.90, dataUltimoPreco: '2026-08-15' },
  { id: 'pad_pao_forma', nome: 'Pão de Forma Tradicional (Pacote 500g)', categoria: 'Padaria e Lanches', icone: 'pao', precoMedioDF: 7.90, ultimoPreco: 7.90, dataUltimoPreco: '2026-08-28' },
  { id: 'pad_pao_frances', nome: 'Pão Francês Fresquinho (kg)', categoria: 'Padaria e Lanches', icone: 'pao', precoMedioDF: 15.90, ultimoPreco: 15.90, dataUltimoPreco: '2026-08-28' },
  { id: 'pad_pao_queijo', nome: 'Pão de Queijo Congelado (Pacote 400g)', categoria: 'Padaria e Lanches', icone: 'pao', precoMedioDF: 9.90, ultimoPreco: 9.90, dataUltimoPreco: '2026-08-28' },
  { id: 'pad_biscoito_rech', nome: 'Biscoito Recheado Tradicional (Pacote 130g)', categoria: 'Padaria e Lanches', icone: 'biscoito', precoMedioDF: 3.20, ultimoPreco: 3.20, dataUltimoPreco: '2026-08-25' },
  { id: 'pad_biscoito_sal', nome: 'Biscoito Água e Sal / Cream Cracker (Pacote 400g)', categoria: 'Padaria e Lanches', icone: 'biscoito', precoMedioDF: 4.90, ultimoPreco: 4.90, dataUltimoPreco: '2026-08-25' },
  { id: 'pad_torrada', nome: 'Torrada Tradicional Crocante (Pacote 140g)', categoria: 'Padaria e Lanches', icone: 'biscoito', precoMedioDF: 4.50, ultimoPreco: 4.50, dataUltimoPreco: '2026-08-25' },
  { id: 'pad_bolo', nome: 'Bolo de Pacote / Mistura para Bolo (400g)', categoria: 'Padaria e Lanches', icone: 'farinha', precoMedioDF: 5.90, ultimoPreco: 5.90, dataUltimoPreco: '2026-08-25' },
  { id: 'hig_escova_cab_raq', nome: 'Escova de Cabelo Almofadada Raquete Desembaraçadora', categoria: 'Higiene', icone: 'cabelo', precoMedioDF: 18.90, ultimoPreco: 18.90, dataUltimoPreco: '2026-09-01' },
  { id: 'hig_escova_cab_red', nome: 'Escova de Cabelo Redonda Térmica para Secador', categoria: 'Higiene', icone: 'cabelo', precoMedioDF: 24.90, ultimoPreco: 24.90, dataUltimoPreco: '2026-09-01' },
  { id: 'hig_pente_cab', nome: 'Pente de Cabelo Antiestático com Dentes Largos', categoria: 'Higiene', icone: 'cabelo', precoMedioDF: 6.90, ultimoPreco: 6.90, dataUltimoPreco: '2026-09-01' },
  { id: 'hig_escova_eletrica', nome: 'Escova Dental Elétrica Recarregável / Refil Cerdas Macias', categoria: 'Higiene', icone: 'dente', precoMedioDF: 49.90, ultimoPreco: 49.90, dataUltimoPreco: '2026-09-01' },
  { id: 'hig_fio_100m', nome: 'Fio Dental com Cera Sabor Menta (100m)', categoria: 'Higiene', icone: 'fiodental', precoMedioDF: 14.90, ultimoPreco: 14.90, dataUltimoPreco: '2026-09-01' },
  { id: 'hig_creme_luminous', nome: 'Creme Dental Branqueador Colgate Luminous White (70g)', categoria: 'Higiene', icone: 'dente', precoMedioDF: 11.90, ultimoPreco: 11.90, dataUltimoPreco: '2026-09-01' },
  { id: 'hig_enxaguante_zero', nome: 'Enxaguante Bucal Antisséptico Zero Álcool (500ml)', categoria: 'Higiene', icone: 'dente', precoMedioDF: 21.90, ultimoPreco: 21.90, dataUltimoPreco: '2026-09-01' },
  { id: 'hig_sab_intimo', nome: 'Sabonete Líquido Íntimo Dermacyd / similar (200ml)', categoria: 'Higiene', icone: 'sabonete', precoMedioDF: 18.90, ultimoPreco: 18.90, dataUltimoPreco: '2026-09-01' },
  { id: 'hig_sab_dove', nome: 'Sabonete em Barra Hidratante Dove Original (90g)', categoria: 'Higiene', icone: 'sabonete', precoMedioDF: 4.50, ultimoPreco: 4.50, dataUltimoPreco: '2026-09-01' },
  { id: 'hig_sab_liq_refil', nome: 'Sabonete Líquido para Mãos Refil Econômico (500ml)', categoria: 'Higiene', icone: 'sabonete', precoMedioDF: 12.90, ultimoPreco: 12.90, dataUltimoPreco: '2026-09-01' },
  { id: 'hig_shampoo_anticaspa', nome: 'Shampoo Anticaspa Clear Men / Head & Shoulders (400ml)', categoria: 'Higiene', icone: 'shampoo', precoMedioDF: 26.90, ultimoPreco: 26.90, dataUltimoPreco: '2026-09-01' },
  { id: 'hig_condic_pantene', nome: 'Condicionador Capilar Pantene Restauração (400ml)', categoria: 'Higiene', icone: 'shampoo', precoMedioDF: 23.90, ultimoPreco: 23.90, dataUltimoPreco: '2026-09-01' },
  { id: 'hig_mascara_capilar', nome: 'Máscara de Tratamento Capilar Hidratação Profunda (1kg)', categoria: 'Higiene', icone: 'shampoo', precoMedioDF: 19.90, ultimoPreco: 19.90, dataUltimoPreco: '2026-09-01' },
  { id: 'hig_creme_pentear', nome: 'Creme para Pentear / Leave-in Definição e Brilho (300ml)', categoria: 'Higiene', icone: 'shampoo', precoMedioDF: 14.90, ultimoPreco: 14.90, dataUltimoPreco: '2026-09-01' },
  { id: 'hig_oleo_capilar', nome: 'Óleo Capilar Reparador de Pontas / Argan (100ml)', categoria: 'Higiene', icone: 'shampoo', precoMedioDF: 29.90, ultimoPreco: 29.90, dataUltimoPreco: '2026-09-01' },
  { id: 'hig_desod_clinical_fem', nome: 'Desodorante Antitranspirante Aerosol Clinical Feminino (150ml)', categoria: 'Higiene', icone: 'sabonete', precoMedioDF: 19.90, ultimoPreco: 19.90, dataUltimoPreco: '2026-09-01' },
  { id: 'hig_desod_clinical_masc', nome: 'Desodorante Antitranspirante Aerosol Clinical Masculino (150ml)', categoria: 'Higiene', icone: 'sabonete', precoMedioDF: 19.90, ultimoPreco: 19.90, dataUltimoPreco: '2026-09-01' },
  { id: 'hig_carga_mach3', nome: 'Cargas para Aparelho de Barbear Gillette Mach 3 (c/ 4 unidades)', categoria: 'Higiene', icone: 'dente', precoMedioDF: 42.90, ultimoPreco: 42.90, dataUltimoPreco: '2026-09-01' },
  { id: 'hig_espuma_barbear', nome: 'Espuma de Barbear Pele Sensível Gillette Foamy (200ml)', categoria: 'Higiene', icone: 'dente', precoMedioDF: 18.90, ultimoPreco: 18.90, dataUltimoPreco: '2026-09-01' },
  { id: 'hig_pos_barba', nome: 'Loção Pós-Barba Refrescante e Hidratante (100ml)', categoria: 'Higiene', icone: 'dente', precoMedioDF: 17.50, ultimoPreco: 17.50, dataUltimoPreco: '2026-09-01' },
  { id: 'hig_absorv_noturno', nome: 'Absorvente Noturno com Abas e Cobertura Suave (Pacote c/ 16)', categoria: 'Higiene', icone: 'sabonete', precoMedioDF: 11.90, ultimoPreco: 11.90, dataUltimoPreco: '2026-09-01' },
  { id: 'hig_absorv_diario', nome: 'Protetor Diário sem Perfume Respirável (Pacote c/ 40)', categoria: 'Higiene', icone: 'sabonete', precoMedioDF: 9.90, ultimoPreco: 9.90, dataUltimoPreco: '2026-09-01' },
  { id: 'hig_protetor_facial', nome: 'Protetor Solar Facial com Toque Seco FPS 50/60 (50g)', categoria: 'Higiene', icone: 'sabonete', precoMedioDF: 49.90, ultimoPreco: 49.90, dataUltimoPreco: '2026-09-01' },
  { id: 'hig_protetor_corporal', nome: 'Protetor Solar Corporal Loção Hidratante FPS 50 (200ml)', categoria: 'Higiene', icone: 'sabonete', precoMedioDF: 39.90, ultimoPreco: 39.90, dataUltimoPreco: '2026-09-01' },
  { id: 'hig_hidratante_corp', nome: 'Hidratante Corporal Pele Seca a Extrasseca Nivea / Cerave (400ml)', categoria: 'Higiene', icone: 'sabonete', precoMedioDF: 24.90, ultimoPreco: 24.90, dataUltimoPreco: '2026-09-01' },
  { id: 'hig_creme_maos', nome: 'Creme Hidratante Reparador para as Mãos (75g)', categoria: 'Higiene', icone: 'sabonete', precoMedioDF: 13.90, ultimoPreco: 13.90, dataUltimoPreco: '2026-09-01' },
  { id: 'hig_sab_facial', nome: 'Sabonete Facial Líquido para Pele Oleosa / Acne (150ml)', categoria: 'Higiene', icone: 'sabonete', precoMedioDF: 34.90, ultimoPreco: 34.90, dataUltimoPreco: '2026-09-01' },
  { id: 'hig_agua_micelar', nome: 'Água Micelar Demaquilante 5 em 1 L\'Oréal (200ml)', categoria: 'Higiene', icone: 'sabonete', precoMedioDF: 28.90, ultimoPreco: 28.90, dataUltimoPreco: '2026-09-01' },
  { id: 'hig_lencos_umedecidos', nome: 'Lenços Umedecidos Toalhinhas para Higiene (Pacote c/ 50)', categoria: 'Higiene', icone: 'papel', precoMedioDF: 8.90, ultimoPreco: 8.90, dataUltimoPreco: '2026-09-01' },
  { id: 'hig_algodao_disco', nome: 'Algodão em Discos para Cuidados Faciais (Pacote c/ 50)', categoria: 'Higiene', icone: 'papel', precoMedioDF: 7.50, ultimoPreco: 7.50, dataUltimoPreco: '2026-09-01' },
  { id: 'hig_algodao_bolas', nome: 'Algodão Hidrófilo em Bolas Multiuso (Pacote 100g)', categoria: 'Higiene', icone: 'papel', precoMedioDF: 6.20, ultimoPreco: 6.20, dataUltimoPreco: '2026-09-01' },
  { id: 'hig_cortador_unha', nome: 'Cortador de Unha em Aço Inox Mundial', categoria: 'Higiene', icone: 'dente', precoMedioDF: 9.90, ultimoPreco: 9.90, dataUltimoPreco: '2026-09-01' },
  { id: 'hig_lixa_unha', nome: 'Lixas para Unhas Dupla Face (Pacote c/ 6 unidades)', categoria: 'Higiene', icone: 'dente', precoMedioDF: 3.50, ultimoPreco: 3.50, dataUltimoPreco: '2026-09-01' },
  { id: 'hig_esmalte_unha', nome: 'Esmalte Cremoso / Verniz Tratamento Risqué / Impala (8ml)', categoria: 'Higiene', icone: 'sabonete', precoMedioDF: 5.50, ultimoPreco: 5.50, dataUltimoPreco: '2026-09-01' },
  { id: 'hig_removedor_esmalte', nome: 'Removedor de Esmalte sem Acetona Suave (100ml)', categoria: 'Higiene', icone: 'sabonete', precoMedioDF: 6.90, ultimoPreco: 6.90, dataUltimoPreco: '2026-09-01' },
  { id: 'hig_fralda_m', nome: 'Fralda Descartável Infantil Tamanho M (Pacote c/ 36)', categoria: 'Higiene', icone: 'sabonete', precoMedioDF: 44.90, ultimoPreco: 44.90, dataUltimoPreco: '2026-09-01' },
  { id: 'hig_fralda_g', nome: 'Fralda Descartável Infantil Tamanho G (Pacote c/ 32)', categoria: 'Higiene', icone: 'sabonete', precoMedioDF: 44.90, ultimoPreco: 44.90, dataUltimoPreco: '2026-09-01' },
  { id: 'hig_fralda_xg', nome: 'Fralda Descartável Infantil Tamanho XG (Pacote c/ 28)', categoria: 'Higiene', icone: 'sabonete', precoMedioDF: 44.90, ultimoPreco: 44.90, dataUltimoPreco: '2026-09-01' },
  { id: 'hig_pomada_assadura', nome: 'Pomada para Assaduras Infantil Bepantol / Hipoglós (45g)', categoria: 'Higiene', icone: 'sabonete', precoMedioDF: 23.90, ultimoPreco: 23.90, dataUltimoPreco: '2026-09-01' },
  { id: 'hig_shampoo_bebe', nome: 'Shampoo Infantil Suave sem Lágrimas Johnson\'s (200ml)', categoria: 'Higiene', icone: 'shampoo', precoMedioDF: 16.90, ultimoPreco: 16.90, dataUltimoPreco: '2026-09-01' },
  { id: 'hig_preservativo', nome: 'Preservativo / Camisinha Jontex / Prudence (Pacote c/ 3)', categoria: 'Higiene', icone: 'sabonete', precoMedioDF: 5.90, ultimoPreco: 5.90, dataUltimoPreco: '2026-09-01' },
  { id: 'hig_curativos', nome: 'Curativos Adesivos Respiráveis tipo Band-Aid (Caixa c/ 20)', categoria: 'Higiene', icone: 'sabonete', precoMedioDF: 7.90, ultimoPreco: 7.90, dataUltimoPreco: '2026-09-01' },
  { id: 'hig_alcool_gel', nome: 'Álcool em Gel 70% Higienizante para Mãos (Pote 400g/500ml)', categoria: 'Higiene', icone: 'sanitaria', precoMedioDF: 9.90, ultimoPreco: 9.90, dataUltimoPreco: '2026-09-01' },
  { id: 'hig_soro_fisiologico', nome: 'Soro Fisiológico 0.9% Frasco Multiuso (500ml)', categoria: 'Higiene', icone: 'agua', precoMedioDF: 6.50, ultimoPreco: 6.50, dataUltimoPreco: '2026-09-01' },
  { id: 'hig_antisseptico', nome: 'Spray Antisséptico Merthiolate / similar para Machucados (50ml)', categoria: 'Higiene', icone: 'sabonete', precoMedioDF: 16.50, ultimoPreco: 16.50, dataUltimoPreco: '2026-09-01' },
  { id: 'hig_gel_fixador', nome: 'Gel Fixador de Cabelo Cola / Efeito Molhado (250g)', categoria: 'Higiene', icone: 'cabelo', precoMedioDF: 8.90, ultimoPreco: 8.90, dataUltimoPreco: '2026-09-01' },
  { id: 'hig_reparador_pontas', nome: 'Reparador de Pontas Óleo de Silicone para Cabelos (30ml)', categoria: 'Higiene', icone: 'cabelo', precoMedioDF: 11.50, ultimoPreco: 11.50, dataUltimoPreco: '2026-09-01' },
  { id: 'hig_pinça_sobrancelha', nome: 'Pinça para Sobrancelha em Aço Inox Ponta Reta/Chanfrada', categoria: 'Higiene', icone: 'dente', precoMedioDF: 8.90, ultimoPreco: 8.90, dataUltimoPreco: '2026-09-01' },
  { id: 'hig_touca_banho', nome: 'Touca de Banho Impermeável Plástica com Elástico', categoria: 'Higiene', icone: 'cabelo', precoMedioDF: 4.50, ultimoPreco: 4.50, dataUltimoPreco: '2026-09-01' },
  { id: 'hig_sabonete_antbac', nome: 'Sabonete Antibacteriano Protex / Dettol (85g)', categoria: 'Higiene', icone: 'sabonete', precoMedioDF: 3.90, ultimoPreco: 3.90, dataUltimoPreco: '2026-09-01' },
  { id: 'limp_escova_roupa', nome: 'Escova de Lavar Roupas Multiuso com Cerdas de Nylon', categoria: 'Limpeza', icone: 'sanitaria', precoMedioDF: 6.90, ultimoPreco: 6.90, dataUltimoPreco: '2026-09-01' },
  { id: 'limp_escova_sanitaria', nome: 'Escova Sanitária para Vaso Sanitário com Suporte', categoria: 'Limpeza', icone: 'sanitaria', precoMedioDF: 14.90, ultimoPreco: 14.90, dataUltimoPreco: '2026-09-01' },
  { id: 'limp_sabao_omo_24', nome: 'Sabão em Pó OMO Lavagem Perfeita Caixa (2.4kg)', categoria: 'Limpeza', icone: 'sabao', precoMedioDF: 27.90, ultimoPreco: 27.90, dataUltimoPreco: '2026-09-01' },
  { id: 'limp_sabao_liq_3l', nome: 'Sabão Líquido Lava-Roupas Concentrado OMO / Ariel (3L)', categoria: 'Limpeza', icone: 'sabao', precoMedioDF: 39.90, ultimoPreco: 39.90, dataUltimoPreco: '2026-09-01' },
  { id: 'limp_sabao_barra_ype', nome: 'Sabão em Barra Glicerinado Ypê Neutro (Pacote c/ 5 de 200g)', categoria: 'Limpeza', icone: 'sabao', precoMedioDF: 12.90, ultimoPreco: 12.90, dataUltimoPreco: '2026-09-01' },
  { id: 'limp_amaciante_comfort', nome: 'Amaciante Concentrado Comfort Toque Suave (1L)', categoria: 'Limpeza', icone: 'amaciante', precoMedioDF: 16.90, ultimoPreco: 16.90, dataUltimoPreco: '2026-09-01' },
  { id: 'limp_amaciante_downy', nome: 'Amaciante Concentrado Downy Brisa de Verão (1L)', categoria: 'Limpeza', icone: 'amaciante', precoMedioDF: 18.50, ultimoPreco: 18.50, dataUltimoPreco: '2026-09-01' },
  { id: 'limp_tira_manchas_po', nome: 'Tira Manchas em Pó para Roupas Vanish Oxi Action (450g)', categoria: 'Limpeza', icone: 'sabao', precoMedioDF: 24.90, ultimoPreco: 24.90, dataUltimoPreco: '2026-09-01' },
  { id: 'limp_alvejante_sem_cloro', nome: 'Alvejante sem Cloro para Roupas Coloridas (1.5L)', categoria: 'Limpeza', icone: 'sanitaria', precoMedioDF: 14.90, ultimoPreco: 14.90, dataUltimoPreco: '2026-09-01' },
  { id: 'limp_deterg_pastilha', nome: 'Pastilhas para Máquina Lava-Louças Finish Powerball (c/ 15)', categoria: 'Limpeza', icone: 'detergente', precoMedioDF: 36.90, ultimoPreco: 36.90, dataUltimoPreco: '2026-09-01' },
  { id: 'limp_secante_lava_louca', nome: 'Líquido Secante e Abrilhantador para Lava-Louças (250ml)', categoria: 'Limpeza', icone: 'detergente', precoMedioDF: 19.90, ultimoPreco: 19.90, dataUltimoPreco: '2026-09-01' },
  { id: 'limp_desengord_cozinha', nome: 'Desengordurante para Cozinha e Fogão Veja / Mr Músculo Spray (500ml)', categoria: 'Limpeza', icone: 'detergente', precoMedioDF: 9.90, ultimoPreco: 9.90, dataUltimoPreco: '2026-09-01' },
  { id: 'limp_limpa_vidros', nome: 'Limpa Vidros e Espelhos Vidrex com Gatilho Spray (500ml)', categoria: 'Limpeza', icone: 'detergente', precoMedioDF: 8.90, ultimoPreco: 8.90, dataUltimoPreco: '2026-09-01' },
  { id: 'limp_pinho_sol_1l', nome: 'Desinfetante Pinho Sol Tradicional Original (1L)', categoria: 'Limpeza', icone: 'desinfetante', precoMedioDF: 11.90, ultimoPreco: 11.90, dataUltimoPreco: '2026-09-01' },
  { id: 'limp_lysoform_1l', nome: 'Desinfetante Lysoform Bruto Germicida / Bactericida (1L)', categoria: 'Limpeza', icone: 'desinfetante', precoMedioDF: 15.90, ultimoPreco: 15.90, dataUltimoPreco: '2026-09-01' },
  { id: 'limp_cloro_gel', nome: 'Cloro Gel Ativo Sanitário Harpic / Veja (500ml)', categoria: 'Limpeza', icone: 'sanitaria', precoMedioDF: 10.90, ultimoPreco: 10.90, dataUltimoPreco: '2026-09-01' },
  { id: 'limp_pastilha_adesiva', nome: 'Pastilhas Adesivas Desodorizantes para Vaso Harpic (c/ 3)', categoria: 'Limpeza', icone: 'desinfetante', precoMedioDF: 9.50, ultimoPreco: 9.50, dataUltimoPreco: '2026-09-01' },
  { id: 'limp_bloco_vaso', nome: 'Bloco Sanitário Perfumado com Gancho para Vaso', categoria: 'Limpeza', icone: 'desinfetante', precoMedioDF: 4.90, ultimoPreco: 4.90, dataUltimoPreco: '2026-09-01' },
  { id: 'limp_odorizador_spray', nome: 'Odorizador de Ambiente em Aerossol Glade / Bom Ar (360ml)', categoria: 'Limpeza', icone: 'desinfetante', precoMedioDF: 12.90, ultimoPreco: 12.90, dataUltimoPreco: '2026-09-01' },
  { id: 'limp_difusor_aroma', nome: 'Difusor de Aromas com Varetas Lavanda / Vanilla (100ml)', categoria: 'Limpeza', icone: 'desinfetante', precoMedioDF: 16.90, ultimoPreco: 16.90, dataUltimoPreco: '2026-09-01' },
  { id: 'limp_limpador_perfumado', nome: 'Limpador Perfumado para Pisos Casa & Perfume / Ajax (1L)', categoria: 'Limpeza', icone: 'desinfetante', precoMedioDF: 7.90, ultimoPreco: 7.90, dataUltimoPreco: '2026-09-01' },
  { id: 'limp_cera_liquida', nome: 'Cera Líquida Autobrilho para Pisos Poliflor (750ml)', categoria: 'Limpeza', icone: 'sanitaria', precoMedioDF: 14.50, ultimoPreco: 14.50, dataUltimoPreco: '2026-09-01' },
  { id: 'limp_lustra_moveis', nome: 'Lustra Móveis com Silicone Óleo de Peroba / Poliflor (200ml)', categoria: 'Limpeza', icone: 'detergente', precoMedioDF: 8.90, ultimoPreco: 8.90, dataUltimoPreco: '2026-09-01' },
  { id: 'limp_esponja_antiader', nome: 'Esponja Macia Não Risca para Panelas Antiaderentes (c/ 3)', categoria: 'Limpeza', icone: 'detergente', precoMedioDF: 6.90, ultimoPreco: 6.90, dataUltimoPreco: '2026-09-01' },
  { id: 'limp_pano_perfex_rolo', nome: 'Pano Multiuso Tipo Perfex em Rolo Picotado (Rolo c/ 50)', categoria: 'Limpeza', icone: 'papel', precoMedioDF: 14.90, ultimoPreco: 14.90, dataUltimoPreco: '2026-09-01' },
  { id: 'limp_pano_chao_grosso', nome: 'Pano de Chão Alvejado Grosso 100% Algodão Xadrez (Unidade)', categoria: 'Limpeza', icone: 'papel', precoMedioDF: 5.90, ultimoPreco: 5.90, dataUltimoPreco: '2026-09-01' },
  { id: 'limp_pano_microfibra', nome: 'Pano de Microfibra de Alta Absorção para Limpeza Geral', categoria: 'Limpeza', icone: 'papel', precoMedioDF: 6.90, ultimoPreco: 6.90, dataUltimoPreco: '2026-09-01' },
  { id: 'limp_rodo_40cm', nome: 'Rodo de Borracha Duplo 40cm com Cabo Resistente', categoria: 'Limpeza', icone: 'sanitaria', precoMedioDF: 13.90, ultimoPreco: 13.90, dataUltimoPreco: '2026-09-01' },
  { id: 'limp_vassoura_interior', nome: 'Vassoura de Cerdas Macias para Pisos Delicados com Cabo', categoria: 'Limpeza', icone: 'sanitaria', precoMedioDF: 15.90, ultimoPreco: 15.90, dataUltimoPreco: '2026-09-01' },
  { id: 'limp_vassoura_piacava', nome: 'Vassoura Piaçava Reforçada para Calçada e Área Externa', categoria: 'Limpeza', icone: 'sanitaria', precoMedioDF: 17.90, ultimoPreco: 17.90, dataUltimoPreco: '2026-09-01' },
  { id: 'limp_pa_lixo_cabo', nome: 'Pá de Lixo Articulada com Cabo Longo Plástica', categoria: 'Limpeza', icone: 'sanitaria', precoMedioDF: 14.90, ultimoPreco: 14.90, dataUltimoPreco: '2026-09-01' },
  { id: 'limp_balde_10l', nome: 'Balde Plástico Graduado com Alça de Metal (10L)', categoria: 'Limpeza', icone: 'sanitaria', precoMedioDF: 11.90, ultimoPreco: 11.90, dataUltimoPreco: '2026-09-01' },
  { id: 'limp_desentupidor_vaso', nome: 'Desentupidor de Borracha para Vaso Sanitário com Cabo', categoria: 'Limpeza', icone: 'sanitaria', precoMedioDF: 9.90, ultimoPreco: 9.90, dataUltimoPreco: '2026-09-01' },
  { id: 'limp_diabo_verde', nome: 'Desentupidor Líquido de Pias e Ralos Diabo Verde (1L)', categoria: 'Limpeza', icone: 'sanitaria', precoMedioDF: 19.90, ultimoPreco: 19.90, dataUltimoPreco: '2026-09-01' },
  { id: 'limp_inseticida_spray', nome: 'Inseticida em Aerossol Multi-insetos SBP / Baygon (300ml)', categoria: 'Limpeza', icone: 'sanitaria', precoMedioDF: 13.90, ultimoPreco: 13.90, dataUltimoPreco: '2026-09-01' },
  { id: 'limp_repelente_tomada', nome: 'Repelente Elétrico de Tomada SBP Líquido 45 Noites Refil', categoria: 'Limpeza', icone: 'sanitaria', precoMedioDF: 16.90, ultimoPreco: 16.90, dataUltimoPreco: '2026-09-01' },
  { id: 'limp_repelente_off', nome: 'Repelente Corporal em Spray Off / Repelex Família (200ml)', categoria: 'Limpeza', icone: 'sanitaria', precoMedioDF: 22.90, ultimoPreco: 22.90, dataUltimoPreco: '2026-09-01' },
  { id: 'limp_saco_30l', nome: 'Saco de Lixo Reforçado 30 Litros (Rolo c/ 30 unidades)', categoria: 'Limpeza', icone: 'sanitaria', precoMedioDF: 9.90, ultimoPreco: 9.90, dataUltimoPreco: '2026-09-01' },
  { id: 'limp_saco_100l', nome: 'Saco de Lixo Super Reforçado 100 Litros Preto (Rolo c/ 15)', categoria: 'Limpeza', icone: 'sanitaria', precoMedioDF: 16.90, ultimoPreco: 16.90, dataUltimoPreco: '2026-09-01' },
  { id: 'limp_luva_borracha', nome: 'Luva de Borracha Látex Amarela para Limpeza (Par)', categoria: 'Limpeza', icone: 'sanitaria', precoMedioDF: 6.90, ultimoPreco: 6.90, dataUltimoPreco: '2026-09-01' },
  { id: 'limp_prendedor_roupa', nome: 'Prendedores de Roupas Plásticos com Mola (Embalagem c/ 24)', categoria: 'Limpeza', icone: 'sanitaria', precoMedioDF: 7.90, ultimoPreco: 7.90, dataUltimoPreco: '2026-09-01' },
  { id: 'limp_tira_ferrugem', nome: 'Tira Ferrugem em Tecidos e Roupas Semorin (50ml)', categoria: 'Limpeza', icone: 'detergente', precoMedioDF: 8.50, ultimoPreco: 8.50, dataUltimoPreco: '2026-09-01' },
  { id: 'limp_soda_caustica', nome: 'Soda Cáustica em Escamas 99% para Limpeza Pesada (1kg)', categoria: 'Limpeza', icone: 'sanitaria', precoMedioDF: 17.90, ultimoPreco: 17.90, dataUltimoPreco: '2026-09-01' },
  { id: 'limp_limpa_forno', nome: 'Limpa Forno e Grelhas Tradicional com Pincel Fácil (250ml)', categoria: 'Limpeza', icone: 'detergente', precoMedioDF: 11.50, ultimoPreco: 11.50, dataUltimoPreco: '2026-09-01' },
  { id: 'limp_limpa_aluminio', nome: 'Brilho Alumínio Limpa e Desengordura Panelas (500ml)', categoria: 'Limpeza', icone: 'detergente', precoMedioDF: 4.80, ultimoPreco: 4.80, dataUltimoPreco: '2026-09-01' },
  { id: 'limp_cloro_puro_5l', nome: 'Hipoclorito de Sódio / Cloro Concentrado Galão (5 Litros)', categoria: 'Limpeza', icone: 'sanitaria', precoMedioDF: 15.90, ultimoPreco: 15.90, dataUltimoPreco: '2026-09-01' },
  { id: 'limp_sacola_retornavel', nome: 'Sacola Ecológica Retornável Reutilizável de Supermercado', categoria: 'Limpeza', icone: 'papel', precoMedioDF: 5.90, ultimoPreco: 5.90, dataUltimoPreco: '2026-09-01' },
  { id: 'limp_desumidificador', nome: 'Desumidificador Antimofo para Guarda-Roupas Secar (Pote 180g)', categoria: 'Limpeza', icone: 'desinfetante', precoMedioDF: 7.50, ultimoPreco: 7.50, dataUltimoPreco: '2026-09-01' },
  { id: 'limp_naftalina', nome: 'Naftalina em Esferas Antipragas e Traças (Pacote 100g)', categoria: 'Limpeza', icone: 'desinfetante', precoMedioDF: 4.90, ultimoPreco: 4.90, dataUltimoPreco: '2026-09-01' },
  { id: 'limp_limpa_carpete', nome: 'Limpador de Estofados e Carpetes a Seco Tuff Stuff Spray (300ml)', categoria: 'Limpeza', icone: 'detergente', precoMedioDF: 21.90, ultimoPreco: 21.90, dataUltimoPreco: '2026-09-01' },
  { id: 'h_mirtilo', nome: 'Mirtilo / Blueberry Fresco Selecionado (Bandeja 125g)', categoria: 'Hortifrúti', icone: 'fruta', precoMedioDF: 12.90, ultimoPreco: 12.90, dataUltimoPreco: '2026-09-01' },
  { id: 'h_kiwi', nome: 'Kiwi Verde Importado Selecionado (kg)', categoria: 'Hortifrúti', icone: 'fruta', precoMedioDF: 18.90, ultimoPreco: 18.90, dataUltimoPreco: '2026-09-01' },
  { id: 'h_ameixa_fresca', nome: 'Ameixa Vermelha Nacional Fresca (kg)', categoria: 'Hortifrúti', icone: 'fruta', precoMedioDF: 14.90, ultimoPreco: 14.90, dataUltimoPreco: '2026-09-01' },
  { id: 'h_pessego', nome: 'Pêssego Amarelo Nacional Fresco (kg)', categoria: 'Hortifrúti', icone: 'fruta', precoMedioDF: 13.90, ultimoPreco: 13.90, dataUltimoPreco: '2026-09-01' },
  { id: 'h_pera_williams', nome: 'Pêra Williams / D\'Anjou Argentina (kg)', categoria: 'Hortifrúti', icone: 'fruta', precoMedioDF: 12.90, ultimoPreco: 12.90, dataUltimoPreco: '2026-09-01' },
  { id: 'h_uva_thompson', nome: 'Uva Verde Thompson sem Semente (Bandeja 500g)', categoria: 'Hortifrúti', icone: 'fruta', precoMedioDF: 9.90, ultimoPreco: 9.90, dataUltimoPreco: '2026-09-01' },
  { id: 'h_uva_vitoria', nome: 'Uva Roxa Vitória sem Sementes Doce (Bandeja 500g)', categoria: 'Hortifrúti', icone: 'fruta', precoMedioDF: 8.90, ultimoPreco: 8.90, dataUltimoPreco: '2026-09-01' },
  { id: 'h_coco_verde', nome: 'Coco Verde Gelado com Água (Unidade)', categoria: 'Hortifrúti', icone: 'fruta', precoMedioDF: 4.90, ultimoPreco: 4.90, dataUltimoPreco: '2026-09-01' },
  { id: 'h_coco_seco', nome: 'Coco Seco Inteiro da Bahia (Unidade)', categoria: 'Hortifrúti', icone: 'fruta', precoMedioDF: 5.50, ultimoPreco: 5.50, dataUltimoPreco: '2026-09-01' },
  { id: 'h_goiaba_vermelha', nome: 'Goiaba Vermelha Doce Selecionada (kg)', categoria: 'Hortifrúti', icone: 'fruta', precoMedioDF: 7.90, ultimoPreco: 7.90, dataUltimoPreco: '2026-09-01' },
  { id: 'h_manga_tommy', nome: 'Manga Tommy Atkins Madura (kg)', categoria: 'Hortifrúti', icone: 'fruta', precoMedioDF: 5.50, ultimoPreco: 5.50, dataUltimoPreco: '2026-09-01' },
  { id: 'h_jabuticaba', nome: 'Jabuticaba Sabará Fresquinha (Bandeja 500g)', categoria: 'Hortifrúti', icone: 'fruta', precoMedioDF: 11.90, ultimoPreco: 11.90, dataUltimoPreco: '2026-09-01' },
  { id: 'h_pitaya', nome: 'Pitaya Rosa Polpa Vermelha ou Branca (kg)', categoria: 'Hortifrúti', icone: 'fruta', precoMedioDF: 19.90, ultimoPreco: 19.90, dataUltimoPreco: '2026-09-01' },
  { id: 'h_avocado', nome: 'Abacate Tipo Avocado Pequeno Hass (kg)', categoria: 'Hortifrúti', icone: 'fruta', precoMedioDF: 14.90, ultimoPreco: 14.90, dataUltimoPreco: '2026-09-01' },
  { id: 'h_maracuja_doce', nome: 'Maracujá Doce para Comer de Colher (kg)', categoria: 'Hortifrúti', icone: 'fruta', precoMedioDF: 16.90, ultimoPreco: 16.90, dataUltimoPreco: '2026-09-01' },
  { id: 'h_caqui', nome: 'Caqui Fuyu / Chocolate Doce (kg)', categoria: 'Hortifrúti', icone: 'fruta', precoMedioDF: 9.90, ultimoPreco: 9.90, dataUltimoPreco: '2026-09-01' },
  { id: 'h_inhame', nome: 'Inhame da Terra Fresco Selecionado (kg)', categoria: 'Hortifrúti', icone: 'legumes', precoMedioDF: 6.90, ultimoPreco: 6.90, dataUltimoPreco: '2026-09-01' },
  { id: 'h_cara', nome: 'Cará Branco Especial Selecionado (kg)', categoria: 'Hortifrúti', icone: 'legumes', precoMedioDF: 7.50, ultimoPreco: 7.50, dataUltimoPreco: '2026-09-01' },
  { id: 'h_batata_asterix', nome: 'Batata Asterix Rosada Especial para Fritar (kg)', categoria: 'Hortifrúti', icone: 'batata', precoMedioDF: 6.50, ultimoPreco: 6.50, dataUltimoPreco: '2026-09-01' },
  { id: 'h_batata_bolinha', nome: 'Batatinha Bolinha para Conserva (kg)', categoria: 'Hortifrúti', icone: 'batata', precoMedioDF: 5.90, ultimoPreco: 5.90, dataUltimoPreco: '2026-09-01' },
  { id: 'h_alho_poro', nome: 'Alho Poró Fresco Higienizado (Maço / Unidade)', categoria: 'Hortifrúti', icone: 'folhas', precoMedioDF: 4.90, ultimoPreco: 4.90, dataUltimoPreco: '2026-09-01' },
  { id: 'h_alho_descascado', nome: 'Alho Descascado em Pote Prático (200g)', categoria: 'Hortifrúti', icone: 'alho', precoMedioDF: 8.90, ultimoPreco: 8.90, dataUltimoPreco: '2026-09-01' },
  { id: 'h_gengibre', nome: 'Gengibre Fresco Selecionado (kg)', categoria: 'Hortifrúti', icone: 'legumes', precoMedioDF: 14.90, ultimoPreco: 14.90, dataUltimoPreco: '2026-09-01' },
  { id: 'h_pimenta_dedo', nome: 'Pimenta Dedo de Moça Fresca (Bandeja 100g)', categoria: 'Hortifrúti', icone: 'legumes', precoMedioDF: 3.90, ultimoPreco: 3.90, dataUltimoPreco: '2026-09-01' },
  { id: 'h_pimenta_biquinho', nome: 'Pimenta Biquinho Doce Fresca (Bandeja 150g)', categoria: 'Hortifrúti', icone: 'legumes', precoMedioDF: 4.50, ultimoPreco: 4.50, dataUltimoPreco: '2026-09-01' },
  { id: 'h_pimenta_cheiro', nome: 'Pimenta de Cheiro Amarela do Norte (Bandeja 100g)', categoria: 'Hortifrúti', icone: 'legumes', precoMedioDF: 4.20, ultimoPreco: 4.20, dataUltimoPreco: '2026-09-01' },
  { id: 'h_tomate_cereja', nome: 'Tomate Grape / Tomatinho Cereja Doce (Bandeja 250g)', categoria: 'Hortifrúti', icone: 'tomate', precoMedioDF: 5.90, ultimoPreco: 5.90, dataUltimoPreco: '2026-09-01' },
  { id: 'h_tomate_holandes', nome: 'Tomate Holandês em Rama Especial (Bandeja 400g)', categoria: 'Hortifrúti', icone: 'tomate', precoMedioDF: 9.90, ultimoPreco: 9.90, dataUltimoPreco: '2026-09-01' },
  { id: 'h_milho_espiga', nome: 'Milho Verde em Espiga Fresco (Bandeja c/ 4 ou 5)', categoria: 'Hortifrúti', icone: 'legumes', precoMedioDF: 5.90, ultimoPreco: 5.90, dataUltimoPreco: '2026-09-01' },
  { id: 'h_brocolis_ninja', nome: 'Brócolis Tipo Ninja / Japonês (Unidade)', categoria: 'Hortifrúti', icone: 'folhas', precoMedioDF: 6.90, ultimoPreco: 6.90, dataUltimoPreco: '2026-09-01' },
  { id: 'h_couve_flor', nome: 'Couve-Flor Branca Fresca Selecionada (Unidade)', categoria: 'Hortifrúti', icone: 'folhas', precoMedioDF: 7.90, ultimoPreco: 7.90, dataUltimoPreco: '2026-09-01' },
  { id: 'h_repolho_verde', nome: 'Repolho Verde Liso (kg)', categoria: 'Hortifrúti', icone: 'folhas', precoMedioDF: 3.50, ultimoPreco: 3.50, dataUltimoPreco: '2026-09-01' },
  { id: 'h_repolho_roxo', nome: 'Repolho Roxo Crocante (kg)', categoria: 'Hortifrúti', icone: 'folhas', precoMedioDF: 4.90, ultimoPreco: 4.90, dataUltimoPreco: '2026-09-01' },
  { id: 'h_acelga', nome: 'Acelga Fresca em Folhas Grandes (Unidade)', categoria: 'Hortifrúti', icone: 'folhas', precoMedioDF: 5.50, ultimoPreco: 5.50, dataUltimoPreco: '2026-09-01' },
  { id: 'h_agriao', nome: 'Agrião Hidropônico Folhas Frescas (Maço)', categoria: 'Hortifrúti', icone: 'folhas', precoMedioDF: 3.80, ultimoPreco: 3.80, dataUltimoPreco: '2026-09-01' },
  { id: 'h_hortela', nome: 'Hortelã Fresca Aromática (Maço)', categoria: 'Hortifrúti', icone: 'folhas', precoMedioDF: 2.90, ultimoPreco: 2.90, dataUltimoPreco: '2026-09-01' },
  { id: 'h_manjericao', nome: 'Manjericão Fresco para Molho e Pizza (Maço)', categoria: 'Hortifrúti', icone: 'folhas', precoMedioDF: 3.20, ultimoPreco: 3.20, dataUltimoPreco: '2026-09-01' },
  { id: 'h_alecrim', nome: 'Alecrim Fresco Aromático (Bandeja / Maço)', categoria: 'Hortifrúti', icone: 'folhas', precoMedioDF: 3.50, ultimoPreco: 3.50, dataUltimoPreco: '2026-09-01' },
  { id: 'h_tomilho', nome: 'Tomilho Fresco Especial para Carnes (Bandeja)', categoria: 'Hortifrúti', icone: 'folhas', precoMedioDF: 3.90, ultimoPreco: 3.90, dataUltimoPreco: '2026-09-01' },
  { id: 'h_salsa', nome: 'Salsinha Verde Fresca Selecionada (Maço)', categoria: 'Hortifrúti', icone: 'folhas', precoMedioDF: 2.50, ultimoPreco: 2.50, dataUltimoPreco: '2026-09-01' },
  { id: 'h_cebolinha', nome: 'Cebolinha Verde Fresca (Maço)', categoria: 'Hortifrúti', icone: 'folhas', precoMedioDF: 2.50, ultimoPreco: 2.50, dataUltimoPreco: '2026-09-01' },
  { id: 'h_shimeji_preto', nome: 'Cogumelo Shimeji Preto Fresco (Bandeja 200g)', categoria: 'Hortifrúti', icone: 'legumes', precoMedioDF: 11.90, ultimoPreco: 11.90, dataUltimoPreco: '2026-09-01' },
  { id: 'h_shimeji_branco', nome: 'Cogumelo Shimeji Branco Fresco (Bandeja 200g)', categoria: 'Hortifrúti', icone: 'legumes', precoMedioDF: 11.50, ultimoPreco: 11.50, dataUltimoPreco: '2026-09-01' },
  { id: 'h_champignon_fresco', nome: 'Cogumelo Champignon / Paris Fresco Inteiro (Bandeja 200g)', categoria: 'Hortifrúti', icone: 'legumes', precoMedioDF: 12.90, ultimoPreco: 12.90, dataUltimoPreco: '2026-09-01' },
  { id: 'h_shitake_fresco', nome: 'Cogumelo Shitake Fresco Selecionado (Bandeja 200g)', categoria: 'Hortifrúti', icone: 'legumes', precoMedioDF: 13.90, ultimoPreco: 13.90, dataUltimoPreco: '2026-09-01' },
  { id: 'c_file_mignon', nome: 'Filé Mignon Bovino Limpo Peça / Bife (kg)', categoria: 'Carnes e Proteínas', icone: 'carne', precoMedioDF: 69.90, ultimoPreco: 69.90, dataUltimoPreco: '2026-09-01' },
  { id: 'c_ancho', nome: 'Bife de Ancho / Ribeye Bovino para Grelhar (kg)', categoria: 'Carnes e Proteínas', icone: 'carne', precoMedioDF: 54.90, ultimoPreco: 54.90, dataUltimoPreco: '2026-09-01' },
  { id: 'c_chorizo', nome: 'Bife de Chorizo Bovino Selecionado (kg)', categoria: 'Carnes e Proteínas', icone: 'carne', precoMedioDF: 52.90, ultimoPreco: 52.90, dataUltimoPreco: '2026-09-01' },
  { id: 'c_coxao_mole', nome: 'Coxão Mole Bovino em Bifes Macios (kg)', categoria: 'Carnes e Proteínas', icone: 'carne', precoMedioDF: 36.90, ultimoPreco: 36.90, dataUltimoPreco: '2026-09-01' },
  { id: 'c_coxao_duro', nome: 'Coxão Duro Bovino para Assar / Cozinhar (kg)', categoria: 'Carnes e Proteínas', icone: 'carne', precoMedioDF: 34.90, ultimoPreco: 34.90, dataUltimoPreco: '2026-09-01' },
  { id: 'c_rabada', nome: 'Rabada Bovina Cortada em Rodelas (kg)', categoria: 'Carnes e Proteínas', icone: 'carne', precoMedioDF: 32.90, ultimoPreco: 32.90, dataUltimoPreco: '2026-09-01' },
  { id: 'c_ossobuco', nome: 'Ossobuco Bovino com Tutano para Panela (kg)', categoria: 'Carnes e Proteínas', icone: 'carne', precoMedioDF: 26.90, ultimoPreco: 26.90, dataUltimoPreco: '2026-09-01' },
  { id: 'c_mocoto', nome: 'Mocotó Bovino Limpo Cortado (kg)', categoria: 'Carnes e Proteínas', icone: 'carne', precoMedioDF: 16.90, ultimoPreco: 16.90, dataUltimoPreco: '2026-09-01' },
  { id: 'c_lingua_bovina', nome: 'Língua Bovina Limpa Resfriada (kg)', categoria: 'Carnes e Proteínas', icone: 'carne', precoMedioDF: 24.90, ultimoPreco: 24.90, dataUltimoPreco: '2026-09-01' },
  { id: 'c_figado_bovino', nome: 'Fígado Bovino em Bifes Frescos (kg)', categoria: 'Carnes e Proteínas', icone: 'carne', precoMedioDF: 14.90, ultimoPreco: 14.90, dataUltimoPreco: '2026-09-01' },
  { id: 'c_charque', nome: 'Carne Seca Charque Dianteiro Salgado (kg)', categoria: 'Carnes e Proteínas', icone: 'carne', precoMedioDF: 39.90, ultimoPreco: 39.90, dataUltimoPreco: '2026-09-01' },
  { id: 'c_costelinha_suina', nome: 'Costelinha de Porco Suína Resfriada (kg)', categoria: 'Carnes e Proteínas', icone: 'costela', precoMedioDF: 23.90, ultimoPreco: 23.90, dataUltimoPreco: '2026-09-01' },
  { id: 'c_pernil_sem_osso', nome: 'Pernil Suíno sem Osso em Pedaço (kg)', categoria: 'Carnes e Proteínas', icone: 'carne', precoMedioDF: 18.90, ultimoPreco: 18.90, dataUltimoPreco: '2026-09-01' },
  { id: 'c_lombo_suino', nome: 'Lombo Suíno Resfriado em Bifes / Peça (kg)', categoria: 'Carnes e Proteínas', icone: 'carne', precoMedioDF: 21.90, ultimoPreco: 21.90, dataUltimoPreco: '2026-09-01' },
  { id: 'c_bisteca_porco', nome: 'Bisteca Suína com Osso Macia (kg)', categoria: 'Carnes e Proteínas', icone: 'carne', precoMedioDF: 16.90, ultimoPreco: 16.90, dataUltimoPreco: '2026-09-01' },
  { id: 'c_mignon_suino', nome: 'Filé Mignon Suíno Limpinho (kg)', categoria: 'Carnes e Proteínas', icone: 'carne', precoMedioDF: 24.90, ultimoPreco: 24.90, dataUltimoPreco: '2026-09-01' },
  { id: 'c_panceta', nome: 'Panceta Suína para Torresmo Pururuca (kg)', categoria: 'Carnes e Proteínas', icone: 'carne', precoMedioDF: 22.90, ultimoPreco: 22.90, dataUltimoPreco: '2026-09-01' },
  { id: 'c_bacon_fatiado', nome: 'Bacon em Fatias Defumado Seara / Sadia (250g)', categoria: 'Carnes e Proteínas', icone: 'linguica', precoMedioDF: 12.90, ultimoPreco: 12.90, dataUltimoPreco: '2026-09-01' },
  { id: 'c_bacon_pedaco', nome: 'Bacon Defumado em Pedaço / Manta (kg)', categoria: 'Carnes e Proteínas', icone: 'linguica', precoMedioDF: 28.90, ultimoPreco: 28.90, dataUltimoPreco: '2026-09-01' },
  { id: 'c_ling_cuiabana', nome: 'Linguiça Cuiabana Recheada com Queijo para Churrasco (kg)', categoria: 'Carnes e Proteínas', icone: 'linguica', precoMedioDF: 32.90, ultimoPreco: 32.90, dataUltimoPreco: '2026-09-01' },
  { id: 'c_ling_paio', nome: 'Linguiça Paio Defumada para Feijoada (kg)', categoria: 'Carnes e Proteínas', icone: 'linguica', precoMedioDF: 29.90, ultimoPreco: 29.90, dataUltimoPreco: '2026-09-01' },
  { id: 'c_ling_frango', nome: 'Linguiça de Frango Fina para Grelhar (kg)', categoria: 'Carnes e Proteínas', icone: 'linguica', precoMedioDF: 19.90, ultimoPreco: 19.90, dataUltimoPreco: '2026-09-01' },
  { id: 'c_salsicha_hotdog', nome: 'Salsicha Hot Dog Resfriada Sadia / Perdigão (kg)', categoria: 'Carnes e Proteínas', icone: 'linguica', precoMedioDF: 11.90, ultimoPreco: 11.90, dataUltimoPreco: '2026-09-01' },
  { id: 'c_salsicha_viena', nome: 'Salsicha Tipo Viena em Lata / Pacote (300g)', categoria: 'Carnes e Proteínas', icone: 'linguica', precoMedioDF: 9.90, ultimoPreco: 9.90, dataUltimoPreco: '2026-09-01' },
  { id: 'c_sobrecoxa_desoss', nome: 'Sobrecoxa de Frango Desossada sem Pele (kg)', categoria: 'Carnes e Proteínas', icone: 'frango', precoMedioDF: 18.90, ultimoPreco: 18.90, dataUltimoPreco: '2026-09-01' },
  { id: 'c_tulipa_asa', nome: 'Meio da Asa de Frango (Tulipa) Resfriada (kg)', categoria: 'Carnes e Proteínas', icone: 'frango', precoMedioDF: 24.90, ultimoPreco: 24.90, dataUltimoPreco: '2026-09-01' },
  { id: 'c_galeto', nome: 'Galeto Primo Canto Resfriado (Unidade kg)', categoria: 'Carnes e Proteínas', icone: 'frango', precoMedioDF: 14.90, ultimoPreco: 14.90, dataUltimoPreco: '2026-09-01' },
  { id: 'c_figado_frango', nome: 'Fígado de Frango Limpo Resfriado (1kg)', categoria: 'Carnes e Proteínas', icone: 'frango', precoMedioDF: 8.90, ultimoPreco: 8.90, dataUltimoPreco: '2026-09-01' },
  { id: 'c_salmao_file', nome: 'Filé de Salmão Chileno Fresco com Pele (kg)', categoria: 'Carnes e Proteínas', icone: 'peixe', precoMedioDF: 79.90, ultimoPreco: 79.90, dataUltimoPreco: '2026-09-01' },
  { id: 'c_bacalhau_dessalg', nome: 'Lombo de Bacalhau Gadus Morhua Dessalgado Congelado (800g)', categoria: 'Carnes e Proteínas', icone: 'peixe', precoMedioDF: 89.90, ultimoPreco: 89.90, dataUltimoPreco: '2026-09-01' },
  { id: 'c_bacalhau_desfiado', nome: 'Lascas de Bacalhau Dessalgado Congelado (500g)', categoria: 'Carnes e Proteínas', icone: 'peixe', precoMedioDF: 34.90, ultimoPreco: 34.90, dataUltimoPreco: '2026-09-01' },
  { id: 'c_merluza_file', nome: 'Filé de Merluza Austral Congelado sem Pele (800g)', categoria: 'Carnes e Proteínas', icone: 'peixe', precoMedioDF: 27.90, ultimoPreco: 27.90, dataUltimoPreco: '2026-09-01' },
  { id: 'c_camarao_cinza', nome: 'Camarão Cinza Médio Limpo sem Cabeça e Casca (400g)', categoria: 'Carnes e Proteínas', icone: 'peixe', precoMedioDF: 32.90, ultimoPreco: 32.90, dataUltimoPreco: '2026-09-01' },
  { id: 'c_camarao_rosa', nome: 'Camarão Rosa Grande Limpo Congelado (400g)', categoria: 'Carnes e Proteínas', icone: 'peixe', precoMedioDF: 48.90, ultimoPreco: 48.90, dataUltimoPreco: '2026-09-01' },
  { id: 'c_cacao_posta', nome: 'Postas de Cação sem Pele e Espinho (800g)', categoria: 'Carnes e Proteínas', icone: 'peixe', precoMedioDF: 26.90, ultimoPreco: 26.90, dataUltimoPreco: '2026-09-01' },
  { id: 'c_sardinha_limpa', nome: 'Sardinha Inteira Limpa e Eviscerada Congelada (800g)', categoria: 'Carnes e Proteínas', icone: 'peixe', precoMedioDF: 14.90, ultimoPreco: 14.90, dataUltimoPreco: '2026-09-01' },
  { id: 'c_atum_file_fresco', nome: 'Filé de Atum Vermelho Fresco / Congelado (kg)', categoria: 'Carnes e Proteínas', icone: 'peixe', precoMedioDF: 49.90, ultimoPreco: 49.90, dataUltimoPreco: '2026-09-01' },
  { id: 'c_lula_aneis', nome: 'Anéis de Lula Congelados Prontos para Empanar (400g)', categoria: 'Carnes e Proteínas', icone: 'peixe', precoMedioDF: 28.90, ultimoPreco: 28.90, dataUltimoPreco: '2026-09-01' },
  { id: 'c_polvo_limpo', nome: 'Tentáculos de Polvo Cozido Congelado (500g)', categoria: 'Carnes e Proteínas', icone: 'peixe', precoMedioDF: 64.90, ultimoPreco: 64.90, dataUltimoPreco: '2026-09-01' },
  { id: 'c_costela_bov_ripa', nome: 'Costela Bovina Ripa Grossa para Churrasco (kg)', categoria: 'Carnes e Proteínas', icone: 'costela', precoMedioDF: 23.90, ultimoPreco: 23.90, dataUltimoPreco: '2026-09-01' },
  { id: 'c_cupim_bovino', nome: 'Cupim Bovino Alto para Bafo / Churrasqueira (kg)', categoria: 'Carnes e Proteínas', icone: 'carne', precoMedioDF: 36.90, ultimoPreco: 36.90, dataUltimoPreco: '2026-09-01' },
  { id: 'c_medalhao_frango', nome: 'Medalhão de Frango com Bacon Congelado (kg)', categoria: 'Carnes e Proteínas', icone: 'frango', precoMedioDF: 26.90, ultimoPreco: 26.90, dataUltimoPreco: '2026-09-01' },
  { id: 'c_kafta_bovina', nome: 'Espetinho de Kafta Bovina Temperada (Pacote c/ 10)', categoria: 'Carnes e Proteínas', icone: 'carne', precoMedioDF: 29.90, ultimoPreco: 29.90, dataUltimoPreco: '2026-09-01' },
  { id: 'c_espetinho_carne', nome: 'Espetinho de Carne Bovina para Churrasco (Pacote c/ 10)', categoria: 'Carnes e Proteínas', icone: 'carne', precoMedioDF: 34.90, ultimoPreco: 34.90, dataUltimoPreco: '2026-09-01' },
  { id: 'c_figado_isca', nome: 'Iscas de Fígado Bovino Cortadinhas (kg)', categoria: 'Carnes e Proteínas', icone: 'carne', precoMedioDF: 15.50, ultimoPreco: 15.50, dataUltimoPreco: '2026-09-01' },
  { id: 'l_leite_po_ninho', nome: 'Leite em Pó Integral Instantâneo Ninho Lata (380g/400g)', categoria: 'Laticínios e Frios', icone: 'leite', precoMedioDF: 18.90, ultimoPreco: 18.90, dataUltimoPreco: '2026-09-01' },
  { id: 'l_leite_po_molico', nome: 'Leite em Pó Desnatado Molico Rico em Cálcio (280g)', categoria: 'Laticínios e Frios', icone: 'leite', precoMedioDF: 19.90, ultimoPreco: 19.90, dataUltimoPreco: '2026-09-01' },
  { id: 'l_leite_vegetal', nome: 'Bebida Vegetal de Amêndoas / Aveia Silk / A Tal da Castanha (1L)', categoria: 'Laticínios e Frios', icone: 'leite', precoMedioDF: 14.90, ultimoPreco: 14.90, dataUltimoPreco: '2026-09-01' },
  { id: 'l_queijo_coalho', nome: 'Queijo de Coalho em Espetos para Churrasco (Pacote c/ 7)', categoria: 'Laticínios e Frios', icone: 'queijo', precoMedioDF: 19.90, ultimoPreco: 19.90, dataUltimoPreco: '2026-09-01' },
  { id: 'l_parmesao_ralado', nome: 'Queijo Parmesão Ralado Saquinho Parmalat / Faixa Azul (50g)', categoria: 'Laticínios e Frios', icone: 'queijo', precoMedioDF: 4.80, ultimoPreco: 4.80, dataUltimoPreco: '2026-09-01' },
  { id: 'l_parmesao_cunha', nome: 'Queijo Parmesão Tipo Grana Cunha Especial (200g)', categoria: 'Laticínios e Frios', icone: 'queijo', precoMedioDF: 19.90, ultimoPreco: 19.90, dataUltimoPreco: '2026-09-01' },
  { id: 'l_queijo_gorgonzola', nome: 'Queijo Gorgonzola Tipo Azul em Pedaço (150g)', categoria: 'Laticínios e Frios', icone: 'queijo', precoMedioDF: 16.90, ultimoPreco: 16.90, dataUltimoPreco: '2026-09-01' },
  { id: 'l_queijo_brie', nome: 'Queijo Tipo Brie / Camembert Cremoso (125g)', categoria: 'Laticínios e Frios', icone: 'queijo', precoMedioDF: 18.90, ultimoPreco: 18.90, dataUltimoPreco: '2026-09-01' },
  { id: 'l_queijo_provolone', nome: 'Queijo Provolone Defumado em Peça / Fatias (kg)', categoria: 'Laticínios e Frios', icone: 'queijo', precoMedioDF: 48.00, ultimoPreco: 48.00, dataUltimoPreco: '2026-09-01' },
  { id: 'l_queijo_gouda', nome: 'Queijo Tipo Gouda Holandês Suave Fatiado (150g)', categoria: 'Laticínios e Frios', icone: 'queijo', precoMedioDF: 14.90, ultimoPreco: 14.90, dataUltimoPreco: '2026-09-01' },
  { id: 'l_ricota_fresca', nome: 'Ricota Fresca Pura Light Tirolez (400g)', categoria: 'Laticínios e Frios', icone: 'queijo', precoMedioDF: 10.90, ultimoPreco: 10.90, dataUltimoPreco: '2026-09-01' },
  { id: 'l_cottage', nome: 'Queijo Tipo Cottage Cremoso Pote (200g)', categoria: 'Laticínios e Frios', icone: 'queijo', precoMedioDF: 11.90, ultimoPreco: 11.90, dataUltimoPreco: '2026-09-01' },
  { id: 'l_cream_cheese', nome: 'Cream Cheese Tradicional Philadelphia / Danúbio (150g)', categoria: 'Laticínios e Frios', icone: 'manteiga', precoMedioDF: 9.90, ultimoPreco: 9.90, dataUltimoPreco: '2026-09-01' },
  { id: 'l_margarina_qualy', nome: 'Margarina Cremosa com Sal Qualy (500g)', categoria: 'Laticínios e Frios', icone: 'manteiga', precoMedioDF: 7.90, ultimoPreco: 7.90, dataUltimoPreco: '2026-09-01' },
  { id: 'l_manteiga_sem_sal', nome: 'Manteiga de Primeira Qualidade sem Sal Tablete (200g)', categoria: 'Laticínios e Frios', icone: 'manteiga', precoMedioDF: 11.50, ultimoPreco: 11.50, dataUltimoPreco: '2026-09-01' },
  { id: 'l_peito_peru', nome: 'Peito de Peru Defumado Fatiado Sadia / Seara (kg)', categoria: 'Laticínios e Frios', icone: 'carne', precoMedioDF: 49.90, ultimoPreco: 49.90, dataUltimoPreco: '2026-09-01' },
  { id: 'l_blanquet_peru', nome: 'Blanquet de Peru Fatiado Leve (kg)', categoria: 'Laticínios e Frios', icone: 'carne', precoMedioDF: 39.90, ultimoPreco: 39.90, dataUltimoPreco: '2026-09-01' },
  { id: 'l_salame_italiano', nome: 'Salame Tipo Italiano Fatiado Sadia (100g)', categoria: 'Laticínios e Frios', icone: 'carne', precoMedioDF: 9.90, ultimoPreco: 9.90, dataUltimoPreco: '2026-09-01' },
  { id: 'l_salame_peca', nome: 'Salame Italiano Inteiro Peça Defumado (kg)', categoria: 'Laticínios e Frios', icone: 'carne', precoMedioDF: 64.90, ultimoPreco: 64.90, dataUltimoPreco: '2026-09-01' },
  { id: 'l_mortadela_bologna', nome: 'Mortadela Bologna Tradicional Fatiada Ceratti / Sadia (kg)', categoria: 'Laticínios e Frios', icone: 'carne', precoMedioDF: 32.90, ultimoPreco: 32.90, dataUltimoPreco: '2026-09-01' },
  { id: 'l_mortadela_defumada', nome: 'Mortadela de Frango / Defumada Fatiada (kg)', categoria: 'Laticínios e Frios', icone: 'carne', precoMedioDF: 16.90, ultimoPreco: 16.90, dataUltimoPreco: '2026-09-01' },
  { id: 'l_presunto_parma', nome: 'Presunto Cru Tipo Italiano / Parma Fatiado (100g)', categoria: 'Laticínios e Frios', icone: 'carne', precoMedioDF: 24.90, ultimoPreco: 24.90, dataUltimoPreco: '2026-09-01' },
  { id: 'l_iogurte_grego', nome: 'Iogurte Grego Tradicional Pote Vigor / Danone (100g)', categoria: 'Laticínios e Frios', icone: 'iogurte', precoMedioDF: 3.80, ultimoPreco: 3.80, dataUltimoPreco: '2026-09-01' },
  { id: 'l_iogurte_garrafa_1kg', nome: 'Iogurte Sabor Morango / Frutas Vermelhas Garrafa (1kg)', categoria: 'Laticínios e Frios', icone: 'iogurte', precoMedioDF: 12.90, ultimoPreco: 12.90, dataUltimoPreco: '2026-09-01' },
  { id: 'l_leite_fermentado', nome: 'Leite Fermentado com Lactobacilos Tipo Yakult / Chamyto (Pack c/ 6)', categoria: 'Laticínios e Frios', icone: 'leite', precoMedioDF: 6.90, ultimoPreco: 6.90, dataUltimoPreco: '2026-09-01' },
  { id: 'l_petit_suisse', nome: 'Queijo Petit Suisse Sabor Morango Danoninho (Bandeja c/ 8)', categoria: 'Laticínios e Frios', icone: 'iogurte', precoMedioDF: 9.90, ultimoPreco: 9.90, dataUltimoPreco: '2026-09-01' },
  { id: 'l_coalhada', nome: 'Coalhada Fresca Tradicional Pote (170g)', categoria: 'Laticínios e Frios', icone: 'iogurte', precoMedioDF: 4.50, ultimoPreco: 4.50, dataUltimoPreco: '2026-09-01' },
  { id: 'l_nata_fresca', nome: 'Nata Pasteurizada Fresca Pote (300g)', categoria: 'Laticínios e Frios', icone: 'manteiga', precoMedioDF: 11.90, ultimoPreco: 11.90, dataUltimoPreco: '2026-09-01' },
  { id: 'l_chantilly_spray', nome: 'Creme Chantilly Spray Pronto para Servir (250g)', categoria: 'Laticínios e Frios', icone: 'leite', precoMedioDF: 19.90, ultimoPreco: 19.90, dataUltimoPreco: '2026-09-01' },
  { id: 'l_sobremesa_chocolate', nome: 'Sobremesa Láctea Sabor Chocolate Danette / Chandelle (Pote c/ 2)', categoria: 'Laticínios e Frios', icone: 'iogurte', precoMedioDF: 5.90, ultimoPreco: 5.90, dataUltimoPreco: '2026-09-01' },
  { id: 'l_requeijao_light', nome: 'Requeijão Cremoso Light Copo (200g)', categoria: 'Laticínios e Frios', icone: 'manteiga', precoMedioDF: 8.50, ultimoPreco: 8.50, dataUltimoPreco: '2026-09-01' },
  { id: 'b_arroz_arboreo', nome: 'Arroz Arbóreo Especial para Risoto (1kg)', categoria: 'Básicos e Grãos', icone: 'arroz_1kg', precoMedioDF: 16.90, ultimoPreco: 16.90, dataUltimoPreco: '2026-09-01' },
  { id: 'b_arroz_jasmim', nome: 'Arroz Jasmim Aromático Tailandês (1kg)', categoria: 'Básicos e Grãos', icone: 'arroz_1kg', precoMedioDF: 19.90, ultimoPreco: 19.90, dataUltimoPreco: '2026-09-01' },
  { id: 'b_feijao_fradinho', nome: 'Feijão Fradinho / Corda Selecionado (1kg)', categoria: 'Básicos e Grãos', icone: 'feijao', precoMedioDF: 8.50, ultimoPreco: 8.50, dataUltimoPreco: '2026-09-09' },
  { id: 'b_feijao_vermelho', nome: 'Feijão Vermelho Caldo Grosso (1kg)', categoria: 'Básicos e Grãos', icone: 'feijao_preto', precoMedioDF: 9.90, ultimoPreco: 9.90, dataUltimoPreco: '2026-09-09' },
  { id: 'b_feijao_branco', nome: 'Feijão Branco Especial para Dobradinha / Salada (500g)', categoria: 'Básicos e Grãos', icone: 'feijao', precoMedioDF: 7.90, ultimoPreco: 7.90, dataUltimoPreco: '2026-09-09' },
  { id: 'b_lentilha', nome: 'Lentilha Seca Selecionada (500g)', categoria: 'Básicos e Grãos', icone: 'feijao', precoMedioDF: 6.90, ultimoPreco: 6.90, dataUltimoPreco: '2026-09-01' },
  { id: 'b_grao_bico', nome: 'Grão-de-Bico Cru Selecionado (500g)', categoria: 'Básicos e Grãos', icone: 'feijao', precoMedioDF: 7.90, ultimoPreco: 7.90, dataUltimoPreco: '2026-09-01' },
  { id: 'b_ervilha_seca', nome: 'Ervilha Partida Seca para Sopa (500g)', categoria: 'Básicos e Grãos', icone: 'feijao', precoMedioDF: 5.50, ultimoPreco: 5.50, dataUltimoPreco: '2026-09-01' },
  { id: 'b_farinha_cuscuz', nome: 'Flocão de Milho para Cuscuz Nordestino (500g)', categoria: 'Básicos e Grãos', icone: 'farinha', precoMedioDF: 2.80, ultimoPreco: 2.80, dataUltimoPreco: '2026-09-01' },
  { id: 'b_polvilho_doce', nome: 'Polvilho Doce Especial para Biscoito e Pão de Queijo (1kg)', categoria: 'Básicos e Grãos', icone: 'farinha', precoMedioDF: 8.90, ultimoPreco: 8.90, dataUltimoPreco: '2026-09-01' },
  { id: 'b_polvilho_azedo', nome: 'Polvilho Azedo Selecionado (1kg)', categoria: 'Básicos e Grãos', icone: 'farinha', precoMedioDF: 9.50, ultimoPreco: 9.50, dataUltimoPreco: '2026-09-01' },
  { id: 'b_farinha_rosca', nome: 'Farinha de Rosca Especial para Empanar (500g)', categoria: 'Básicos e Grãos', icone: 'farinha', precoMedioDF: 4.90, ultimoPreco: 4.90, dataUltimoPreco: '2026-09-01' },
  { id: 'b_farinha_panko', nome: 'Farinha Panko para Empanados Crocantes (200g)', categoria: 'Básicos e Grãos', icone: 'farinha', precoMedioDF: 7.90, ultimoPreco: 7.90, dataUltimoPreco: '2026-09-01' },
  { id: 'b_aveia_flocos', nome: 'Aveia em Flocos Finos / Grossos Quaker (170g)', categoria: 'Básicos e Grãos', icone: 'farinha', precoMedioDF: 5.50, ultimoPreco: 5.50, dataUltimoPreco: '2026-09-01' },
  { id: 'b_granola_trad', nome: 'Granola Tradicional Mel e Castanhas Crocante (1kg)', categoria: 'Básicos e Grãos', icone: 'farinha', precoMedioDF: 18.90, ultimoPreco: 18.90, dataUltimoPreco: '2026-09-01' },
  { id: 'b_chia_graos', nome: 'Semente de Chia Natural (200g)', categoria: 'Básicos e Grãos', icone: 'farinha', precoMedioDF: 7.90, ultimoPreco: 7.90, dataUltimoPreco: '2026-09-01' },
  { id: 'b_linhaca_dourada', nome: 'Semente de Linhaça Dourada (200g)', categoria: 'Básicos e Grãos', icone: 'farinha', precoMedioDF: 6.50, ultimoPreco: 6.50, dataUltimoPreco: '2026-09-01' },
  { id: 'b_quinoa_graos', nome: 'Quinoa em Grãos Branca / Mista (250g)', categoria: 'Básicos e Grãos', icone: 'farinha', precoMedioDF: 13.90, ultimoPreco: 13.90, dataUltimoPreco: '2026-09-01' },
  { id: 'b_azeite_acidez_02', nome: 'Azeite de Oliva Extra Virgem Acidez 0.2% Premium (Vidro 500ml)', categoria: 'Básicos e Grãos', icone: 'oleo', precoMedioDF: 42.90, ultimoPreco: 42.90, dataUltimoPreco: '2026-09-01' },
  { id: 'b_vinagre_alcool', nome: 'Vinagre de Álcool Tradicional Limpeza e Culinária (750ml)', categoria: 'Básicos e Grãos', icone: 'oleo', precoMedioDF: 2.20, ultimoPreco: 2.20, dataUltimoPreco: '2026-09-01' },
  { id: 'b_vinagre_maca', nome: 'Vinagre de Maçã 100% Fermentado Natural (750ml)', categoria: 'Básicos e Grãos', icone: 'oleo', precoMedioDF: 4.90, ultimoPreco: 4.90, dataUltimoPreco: '2026-09-01' },
  { id: 'b_vinagre_balsamico', nome: 'Vinagre Balsâmico Aceto Balsamico Italiano (250ml)', categoria: 'Básicos e Grãos', icone: 'oleo', precoMedioDF: 12.90, ultimoPreco: 12.90, dataUltimoPreco: '2026-09-01' },
  { id: 'b_molho_tomate_sache', nome: 'Molho de Tomate Tradicional Pomarola / Fugini Sachê (300g)', categoria: 'Básicos e Grãos', icone: 'tomate', precoMedioDF: 2.39, ultimoPreco: 2.39, dataUltimoPreco: '2026-09-01' },
  { id: 'b_molho_manjericao', nome: 'Molho de Tomate Especial com Manjericão (Sachê 340g)', categoria: 'Básicos e Grãos', icone: 'tomate', precoMedioDF: 3.50, ultimoPreco: 3.50, dataUltimoPreco: '2026-09-01' },
  { id: 'b_passata_tomate', nome: 'Passata de Tomate Rústica sem Pele Italiana (Vidro 680g)', categoria: 'Básicos e Grãos', icone: 'tomate', precoMedioDF: 11.90, ultimoPreco: 11.90, dataUltimoPreco: '2026-09-01' },
  { id: 'b_tomate_pelado', nome: 'Tomate Pelado Inteiro em Lata com Suco (Lata 400g)', categoria: 'Básicos e Grãos', icone: 'tomate', precoMedioDF: 5.90, ultimoPreco: 5.90, dataUltimoPreco: '2026-09-01' },
  { id: 'b_ervilha_lata', nome: 'Ervilha em Conserva Lata Quero / Fugini (170g)', categoria: 'Básicos e Grãos', icone: 'legumes', precoMedioDF: 2.90, ultimoPreco: 2.90, dataUltimoPreco: '2026-09-01' },
  { id: 'b_milho_lata', nome: 'Milho Verde em Conserva Lata Quero / Fugini (170g)', categoria: 'Básicos e Grãos', icone: 'legumes', precoMedioDF: 3.10, ultimoPreco: 3.10, dataUltimoPreco: '2026-09-01' },
  { id: 'b_dueto_lata', nome: 'Milho e Ervilha em Conserva Dueto (Lata 170g)', categoria: 'Básicos e Grãos', icone: 'legumes', precoMedioDF: 3.20, ultimoPreco: 3.20, dataUltimoPreco: '2026-09-01' },
  { id: 'b_azeitona_verde_caroco', nome: 'Azeitona Verde com Caroço Vidro Grande (500g)', categoria: 'Básicos e Grãos', icone: 'legumes', precoMedioDF: 9.90, ultimoPreco: 9.90, dataUltimoPreco: '2026-09-01' },
  { id: 'b_azeitona_sem_caroco', nome: 'Azeitona Verde sem Caroço Vidro (300g)', categoria: 'Básicos e Grãos', icone: 'legumes', precoMedioDF: 8.90, ultimoPreco: 8.90, dataUltimoPreco: '2026-09-01' },
  { id: 'b_azeitona_preta', nome: 'Azeitona Preta Azapa Selecionada Vidro (300g)', categoria: 'Básicos e Grãos', icone: 'legumes', precoMedioDF: 12.90, ultimoPreco: 12.90, dataUltimoPreco: '2026-09-01' },
  { id: 'b_palmito_pupunha', nome: 'Palmito Pupunha / Açaí em Rodelas Vidro (300g drenado)', categoria: 'Básicos e Grãos', icone: 'legumes', precoMedioDF: 19.90, ultimoPreco: 19.90, dataUltimoPreco: '2026-09-01' },
  { id: 'b_champignon_vidro', nome: 'Cogumelo Champignon em Conserva Fatiado Vidro (200g)', categoria: 'Básicos e Grãos', icone: 'legumes', precoMedioDF: 10.90, ultimoPreco: 10.90, dataUltimoPreco: '2026-09-01' },
  { id: 'b_atum_oleo', nome: 'Atum Ralado ao Óleo Comestível Lata Gomes da Costa (170g)', categoria: 'Básicos e Grãos', icone: 'peixe', precoMedioDF: 6.90, ultimoPreco: 6.90, dataUltimoPreco: '2026-09-01' },
  { id: 'b_atum_solido', nome: 'Atum Sólido em Pedaços ao Natural / Azeite (Lata 170g)', categoria: 'Básicos e Grãos', icone: 'peixe', precoMedioDF: 9.90, ultimoPreco: 9.90, dataUltimoPreco: '2026-09-01' },
  { id: 'b_sardinha_molho', nome: 'Sardinha com Molho de Tomate Lata Coqueiro (125g)', categoria: 'Básicos e Grãos', icone: 'peixe', precoMedioDF: 4.50, ultimoPreco: 4.50, dataUltimoPreco: '2026-09-01' },
  { id: 'b_sardinha_oleo', nome: 'Sardinha ao Óleo Comestível Lata Coqueiro (125g)', categoria: 'Básicos e Grãos', icone: 'peixe', precoMedioDF: 4.50, ultimoPreco: 4.50, dataUltimoPreco: '2026-09-01' },
  { id: 'b_maionese_pote', nome: 'Maionese Tradicional Cremosa Hellmann\'s Pote (500g)', categoria: 'Básicos e Grãos', icone: 'oleo', precoMedioDF: 8.90, ultimoPreco: 8.90, dataUltimoPreco: '2026-09-01' },
  { id: 'b_ketchup_heinz', nome: 'Ketchup Tradicional Heinz Frasco Squeeze (397g)', categoria: 'Básicos e Grãos', icone: 'tomate', precoMedioDF: 10.90, ultimoPreco: 10.90, dataUltimoPreco: '2026-09-01' },
  { id: 'b_mostarda_heinz', nome: 'Mostarda Amarela Tradicional Heinz (255g)', categoria: 'Básicos e Grãos', icone: 'oleo', precoMedioDF: 8.50, ultimoPreco: 8.50, dataUltimoPreco: '2026-09-01' },
  { id: 'b_mostarda_dijon', nome: 'Mostarda Francesa Tipo Dijon Original Vidro (200g)', categoria: 'Básicos e Grãos', icone: 'oleo', precoMedioDF: 18.90, ultimoPreco: 18.90, dataUltimoPreco: '2026-09-01' },
  { id: 'b_molho_shoyu', nome: 'Molho de Soja Shoyu Tradicional Sakura (500ml)', categoria: 'Básicos e Grãos', icone: 'oleo', precoMedioDF: 6.90, ultimoPreco: 6.90, dataUltimoPreco: '2026-09-01' },
  { id: 'b_molho_barbecue', nome: 'Molho Barbecue Defumado para Carnes Heinz (397g)', categoria: 'Básicos e Grãos', icone: 'tomate', precoMedioDF: 12.90, ultimoPreco: 12.90, dataUltimoPreco: '2026-09-01' },
  { id: 'b_molho_ingles', nome: 'Molho Inglês Condimentado Tradicional (150ml)', categoria: 'Básicos e Grãos', icone: 'oleo', precoMedioDF: 4.90, ultimoPreco: 4.90, dataUltimoPreco: '2026-09-01' },
  { id: 'b_doce_leite_pote', nome: 'Doce de Leite Tradicional Cremoso Viçosa / Itambé (Pote 400g)', categoria: 'Básicos e Grãos', icone: 'leite', precoMedioDF: 14.90, ultimoPreco: 14.90, dataUltimoPreco: '2026-09-01' },
  { id: 'b_mel_abelha', nome: 'Mel Puro de Abelha Silvestre Bisnaga (300g)', categoria: 'Básicos e Grãos', icone: 'acucar', precoMedioDF: 17.90, ultimoPreco: 17.90, dataUltimoPreco: '2026-09-01' },
  { id: 'b_geleia_morango', nome: 'Geleia de Morango Queensberry 100% Fruta Vidro (320g)', categoria: 'Básicos e Grãos', icone: 'fruta', precoMedioDF: 16.90, ultimoPreco: 16.90, dataUltimoPreco: '2026-09-01' },
  { id: 'b_pasta_amendoim', nome: 'Pasta de Amendoim Integral Torrado Crocante (Pote 500g)', categoria: 'Básicos e Grãos', icone: 'farinha', precoMedioDF: 15.90, ultimoPreco: 15.90, dataUltimoPreco: '2026-09-01' },
  { id: 'b_chocolate_cobertura', nome: 'Chocolate em Barra Meio Amargo para Confeitaria Garoto (1kg)', categoria: 'Básicos e Grãos', icone: 'achocolatado', precoMedioDF: 34.90, ultimoPreco: 34.90, dataUltimoPreco: '2026-09-01' },
  { id: 'b_cacau_po_100', nome: 'Cacau em Pó 100% Puro Solúvel sem Açúcar (Pote 200g)', categoria: 'Básicos e Grãos', icone: 'achocolatado', precoMedioDF: 13.90, ultimoPreco: 13.90, dataUltimoPreco: '2026-09-01' },
  { id: 'b_fermento_biologico', nome: 'Fermento Biológico Seco Instantâneo para Pães Fleischmann (10g)', categoria: 'Básicos e Grãos', icone: 'farinha', precoMedioDF: 1.80, ultimoPreco: 1.80, dataUltimoPreco: '2026-09-01' },
  { id: 'b_fermento_quimico', nome: 'Fermento Químico em Pó para Bolos Royal (Pote 100g)', categoria: 'Básicos e Grãos', icone: 'farinha', precoMedioDF: 3.90, ultimoPreco: 3.90, dataUltimoPreco: '2026-09-01' },
  { id: 'b_bicarbonato', nome: 'Bicarbonato de Sódio Puro Multiuso Culinário (100g)', categoria: 'Básicos e Grãos', icone: 'sal', precoMedioDF: 3.20, ultimoPreco: 3.20, dataUltimoPreco: '2026-09-01' },
  { id: 'beb_agua_15l', nome: 'Água Mineral sem Gás Garrafa (1.5 Litro)', categoria: 'Bebidas', icone: 'agua', precoMedioDF: 2.50, ultimoPreco: 2.50, dataUltimoPreco: '2026-09-01' },
  { id: 'beb_agua_gas_15l', nome: 'Água Mineral com Gás Garrafa (1.5 Litro)', categoria: 'Bebidas', icone: 'agua', precoMedioDF: 2.80, ultimoPreco: 2.80, dataUltimoPreco: '2026-09-01' },
  { id: 'beb_agua_galao_20l', nome: 'Água Mineral Galão Retornável (20 Litros)', categoria: 'Bebidas', icone: 'agua', precoMedioDF: 14.00, ultimoPreco: 14.00, dataUltimoPreco: '2026-09-01' },
  { id: 'beb_agua_tonica_lata', nome: 'Água Tônica Antarctica Tradicional Lata (350ml)', categoria: 'Bebidas', icone: 'refrigerante', precoMedioDF: 3.50, ultimoPreco: 3.50, dataUltimoPreco: '2026-09-01' },
  { id: 'beb_coca_2l', nome: 'Refrigerante Coca-Cola Original Pet (2 Litros)', categoria: 'Bebidas', icone: 'refrigerante', precoMedioDF: 8.99, ultimoPreco: 8.99, dataUltimoPreco: '2026-09-01' },
  { id: 'beb_coca_zero_2l', nome: 'Refrigerante Coca-Cola sem Açúcar Zero Pet (2 Litros)', categoria: 'Bebidas', icone: 'refrigerante', precoMedioDF: 8.99, ultimoPreco: 8.99, dataUltimoPreco: '2026-09-01' },
  { id: 'beb_guarana_2l', nome: 'Refrigerante Guaraná Antarctica Pet (2 Litros)', categoria: 'Bebidas', icone: 'refrigerante', precoMedioDF: 7.99, ultimoPreco: 7.99, dataUltimoPreco: '2026-09-01' },
  { id: 'beb_guarana_zero_2l', nome: 'Refrigerante Guaraná Antarctica Zero Pet (2 Litros)', categoria: 'Bebidas', icone: 'refrigerante', precoMedioDF: 7.99, ultimoPreco: 7.99, dataUltimoPreco: '2026-09-01' },
  { id: 'beb_fanta_laranja_2l', nome: 'Refrigerante Fanta Laranja Pet (2 Litros)', categoria: 'Bebidas', icone: 'refrigerante', precoMedioDF: 7.50, ultimoPreco: 7.50, dataUltimoPreco: '2026-09-01' },
  { id: 'beb_fanta_uva_2l', nome: 'Refrigerante Fanta Uva Pet (2 Litros)', categoria: 'Bebidas', icone: 'refrigerante', precoMedioDF: 7.50, ultimoPreco: 7.50, dataUltimoPreco: '2026-09-01' },
  { id: 'beb_sprite_2l', nome: 'Refrigerante Sprite Lemon Fresh Pet (2 Litros)', categoria: 'Bebidas', icone: 'refrigerante', precoMedioDF: 7.50, ultimoPreco: 7.50, dataUltimoPreco: '2026-09-01' },
  { id: 'beb_suco_uva_aurora', nome: 'Suco de Uva Integral 100% Aurora Garrafa Vidro (1.5L)', categoria: 'Bebidas', icone: 'suco', precoMedioDF: 16.90, ultimoPreco: 16.90, dataUltimoPreco: '2026-09-01' },
  { id: 'beb_suco_laranja_natural_one', nome: 'Suco de Laranja Integral Refrigerado Natural One (900ml)', categoria: 'Bebidas', icone: 'suco', precoMedioDF: 8.90, ultimoPreco: 8.90, dataUltimoPreco: '2026-09-01' },
  { id: 'beb_suco_maracuja_conc', nome: 'Suco Concentrado de Maracujá Garrafa Maguary (500ml)', categoria: 'Bebidas', icone: 'suco', precoMedioDF: 6.90, ultimoPreco: 6.90, dataUltimoPreco: '2026-09-01' },
  { id: 'beb_suco_delvalle_1l', nome: 'Suco Néctar de Pêssego / Uva Del Valle Caixinha (1L)', categoria: 'Bebidas', icone: 'suco', precoMedioDF: 5.90, ultimoPreco: 5.90, dataUltimoPreco: '2026-09-01' },
  { id: 'beb_cha_leao_pessego', nome: 'Chá Gelado Ice Tea Sabor Pêssego / Limão Leão (1.5L)', categoria: 'Bebidas', icone: 'suco', precoMedioDF: 6.90, ultimoPreco: 6.90, dataUltimoPreco: '2026-09-01' },
  { id: 'beb_cha_matte_leao', nome: 'Chá Mate Leão Tradicional Natural Garrafa (1.5L)', categoria: 'Bebidas', icone: 'suco', precoMedioDF: 6.50, ultimoPreco: 6.50, dataUltimoPreco: '2026-09-01' },
  { id: 'beb_cha_sache_camomila', nome: 'Chá em Sachê Camomila e Erva-Cidreira Leão (Caixa c/ 10)', categoria: 'Bebidas', icone: 'suco', precoMedioDF: 4.90, ultimoPreco: 4.90, dataUltimoPreco: '2026-09-01' },
  { id: 'beb_agua_coco_1l', nome: 'Água de Coco 100% Esterilizada Caixinha Kero Coco (1L)', categoria: 'Bebidas', icone: 'suco', precoMedioDF: 8.90, ultimoPreco: 8.90, dataUltimoPreco: '2026-09-01' },
  { id: 'beb_red_bull_lata', nome: 'Energético Red Bull Energy Drink Tradicional Lata (250ml)', categoria: 'Bebidas', icone: 'refrigerante', precoMedioDF: 8.50, ultimoPreco: 8.50, dataUltimoPreco: '2026-09-01' },
  { id: 'beb_monster_lata', nome: 'Energético Monster Energy Tradicional / Zero Lata (473ml)', categoria: 'Bebidas', icone: 'refrigerante', precoMedioDF: 9.90, ultimoPreco: 9.90, dataUltimoPreco: '2026-09-01' },
  { id: 'beb_gatorade_500ml', nome: 'Isotônico Gatorade Sabor Laranja / Limão Garrafa (500ml)', categoria: 'Bebidas', icone: 'suco', precoMedioDF: 5.50, ultimoPreco: 5.50, dataUltimoPreco: '2026-09-01' },
  { id: 'beb_cerveja_heineken_ln', nome: 'Cerveja Puro Malte Heineken Garrafa Long Neck (330ml)', categoria: 'Bebidas', icone: 'cerveja', precoMedioDF: 6.99, ultimoPreco: 6.99, dataUltimoPreco: '2026-09-01' },
  { id: 'beb_cerveja_heineken_pack', nome: 'Cerveja Heineken Puro Malte Long Neck (Pack c/ 6 unidades)', categoria: 'Bebidas', icone: 'cerveja', precoMedioDF: 38.90, ultimoPreco: 38.90, dataUltimoPreco: '2026-09-01' },
  { id: 'beb_cerveja_heineken_zero', nome: 'Cerveja sem Álcool Heineken 0.0 Long Neck (330ml)', categoria: 'Bebidas', icone: 'cerveja', precoMedioDF: 6.99, ultimoPreco: 6.99, dataUltimoPreco: '2026-09-01' },
  { id: 'beb_cerveja_stella_ln', nome: 'Cerveja Stella Artois Puro Malte Long Neck (330ml)', categoria: 'Bebidas', icone: 'cerveja', precoMedioDF: 5.99, ultimoPreco: 5.99, dataUltimoPreco: '2026-09-01' },
  { id: 'beb_cerveja_spaten_lata', nome: 'Cerveja Puro Malte Spaten Lata Munich Helles (350ml)', categoria: 'Bebidas', icone: 'cerveja', precoMedioDF: 4.49, ultimoPreco: 4.49, dataUltimoPreco: '2026-09-01' },
  { id: 'beb_cerveja_amstel_lata', nome: 'Cerveja Puro Malte Amstel Lager Lata (350ml)', categoria: 'Bebidas', icone: 'cerveja', precoMedioDF: 3.99, ultimoPreco: 3.99, dataUltimoPreco: '2026-09-01' },
  { id: 'beb_cerveja_corona_ln', nome: 'Cerveja Corona Extra com Limão Long Neck (330ml)', categoria: 'Bebidas', icone: 'cerveja', precoMedioDF: 6.99, ultimoPreco: 6.99, dataUltimoPreco: '2026-09-01' },
  { id: 'beb_cerveja_budweiser', nome: 'Cerveja Budweiser American Lager Long Neck (330ml)', categoria: 'Bebidas', icone: 'cerveja', precoMedioDF: 5.49, ultimoPreco: 5.49, dataUltimoPreco: '2026-09-01' },
  { id: 'beb_vinho_casillero', nome: 'Vinho Tinto Chileno Cabernet Sauvignon Casillero del Diablo (750ml)', categoria: 'Bebidas', icone: 'vinho', precoMedioDF: 49.90, ultimoPreco: 49.90, dataUltimoPreco: '2026-09-01' },
  { id: 'beb_vinho_reservado', nome: 'Vinho Tinto Suave Reservado Concha y Toro (750ml)', categoria: 'Bebidas', icone: 'vinho', precoMedioDF: 29.90, ultimoPreco: 29.90, dataUltimoPreco: '2026-09-01' },
  { id: 'beb_vinho_branco_seco', nome: 'Vinho Branco Sauvignon Blanc Chileno Seco (750ml)', categoria: 'Bebidas', icone: 'vinho', precoMedioDF: 32.90, ultimoPreco: 32.90, dataUltimoPreco: '2026-09-01' },
  { id: 'beb_espumante_chandon', nome: 'Espumante Brut Chandon Réserve Garrafa (750ml)', categoria: 'Bebidas', icone: 'vinho', precoMedioDF: 89.90, ultimoPreco: 89.90, dataUltimoPreco: '2026-09-01' },
  { id: 'beb_espumante_salton', nome: 'Espumante Moscatel Doce Salton Garrafa (750ml)', categoria: 'Bebidas', icone: 'vinho', precoMedioDF: 36.90, ultimoPreco: 36.90, dataUltimoPreco: '2026-09-01' },
  { id: 'beb_whisky_red_label', nome: 'Whisky Johnnie Walker Red Label Escocês (1 Litro)', categoria: 'Bebidas', icone: 'vinho', precoMedioDF: 89.90, ultimoPreco: 89.90, dataUltimoPreco: '2026-09-01' },
  { id: 'beb_whisky_black_label', nome: 'Whisky Johnnie Walker Black Label 12 Anos (1 Litro)', categoria: 'Bebidas', icone: 'vinho', precoMedioDF: 159.00, ultimoPreco: 159.00, dataUltimoPreco: '2026-09-01' },
  { id: 'beb_vodka_smirnoff', nome: 'Vodka Smirnoff Tradicional Garrafa (998ml)', categoria: 'Bebidas', icone: 'vinho', precoMedioDF: 36.90, ultimoPreco: 36.90, dataUltimoPreco: '2026-09-01' },
  { id: 'beb_vodka_absolut', nome: 'Vodka Sueca Absolut Tradicional Pura (1 Litro)', categoria: 'Bebidas', icone: 'vinho', precoMedioDF: 89.90, ultimoPreco: 89.90, dataUltimoPreco: '2026-09-01' },
  { id: 'beb_gin_tanqueray', nome: 'Gin Tanqueray London Dry Importado Garrafa (750ml)', categoria: 'Bebidas', icone: 'vinho', precoMedioDF: 99.00, ultimoPreco: 99.00, dataUltimoPreco: '2026-09-01' },
  { id: 'beb_cachaca_salinas', nome: 'Cachaça Artesanal Envelhecida Salinas Garrafa (700ml)', categoria: 'Bebidas', icone: 'vinho', precoMedioDF: 39.90, ultimoPreco: 39.90, dataUltimoPreco: '2026-09-01' },
  { id: 'beb_campari', nome: 'Aperitivo Bitter Campari Original Italiano (900ml)', categoria: 'Bebidas', icone: 'vinho', precoMedioDF: 54.90, ultimoPreco: 54.90, dataUltimoPreco: '2026-09-01' },
  { id: 'pad_pao_integral_12', nome: 'Pão de Forma Integral 12 Grãos Pullman (500g)', categoria: 'Padaria e Lanches', icone: 'pao', precoMedioDF: 9.90, ultimoPreco: 9.90, dataUltimoPreco: '2026-09-01' },
  { id: 'pad_pao_hamburguer', nome: 'Pão para Hambúrguer com Gergelim (Pacote c/ 4)', categoria: 'Padaria e Lanches', icone: 'pao', precoMedioDF: 7.50, ultimoPreco: 7.50, dataUltimoPreco: '2026-09-01' },
  { id: 'pad_pao_hotdog', nome: 'Pão para Hot Dog Tradicional Macio (Pacote c/ 6)', categoria: 'Padaria e Lanches', icone: 'pao', precoMedioDF: 6.90, ultimoPreco: 6.90, dataUltimoPreco: '2026-09-01' },
  { id: 'pad_rap10', nome: 'Massa de Tortilha para Wrap Rap10 Tradicional (Pacote c/ 10)', categoria: 'Padaria e Lanches', icone: 'pao', precoMedioDF: 7.90, ultimoPreco: 7.90, dataUltimoPreco: '2026-09-01' },
  { id: 'pad_pao_sirio', nome: 'Pão Sírio Pita Bread Fresco (Pacote c/ 6 unidades)', categoria: 'Padaria e Lanches', icone: 'pao', precoMedioDF: 8.50, ultimoPreco: 8.50, dataUltimoPreco: '2026-09-01' },
  { id: 'pad_pao_alho', nome: 'Pão de Alho Baguete Recheada Santa Massa / Zinho (400g)', categoria: 'Padaria e Lanches', icone: 'pao', precoMedioDF: 13.90, ultimoPreco: 13.90, dataUltimoPreco: '2026-09-01' },
  { id: 'pad_bolo_ingles', nome: 'Bolo Inglês Fatiado de Chocolate / Cenoura Bauducco (250g)', categoria: 'Padaria e Lanches', icone: 'pao', precoMedioDF: 8.90, ultimoPreco: 8.90, dataUltimoPreco: '2026-09-01' },
  { id: 'pad_biscoito_wafer', nome: 'Biscoito Wafer Chocolate / Baunilha Bauducco (140g)', categoria: 'Padaria e Lanches', icone: 'biscoito', precoMedioDF: 3.50, ultimoPreco: 3.50, dataUltimoPreco: '2026-09-01' },
  { id: 'pad_biscoito_oreo', nome: 'Biscoito Recheado Baunilha Oreo Original (144g)', categoria: 'Padaria e Lanches', icone: 'biscoito', precoMedioDF: 4.80, ultimoPreco: 4.80, dataUltimoPreco: '2026-09-01' },
  { id: 'pad_passatempo', nome: 'Biscoito Recheado Chocolate Passatempo Nestlé (130g)', categoria: 'Padaria e Lanches', icone: 'biscoito', precoMedioDF: 3.20, ultimoPreco: 3.20, dataUltimoPreco: '2026-09-01' },
  { id: 'pad_club_social', nome: 'Biscoito Salgado Club Social Original Multipack (Pack c/ 6)', categoria: 'Padaria e Lanches', icone: 'biscoito', precoMedioDF: 5.90, ultimoPreco: 5.90, dataUltimoPreco: '2026-09-01' },
  { id: 'pad_polvilho_salg', nome: 'Biscoito de Polvilho Salgado Azedinho Tradicional (100g)', categoria: 'Padaria e Lanches', icone: 'biscoito', precoMedioDF: 4.50, ultimoPreco: 4.50, dataUltimoPreco: '2026-09-01' },
  { id: 'pad_pringles', nome: 'Batata Frita Pringles Sabor Original / Cebola e Salsa (114g)', categoria: 'Padaria e Lanches', icone: 'biscoito', precoMedioDF: 10.90, ultimoPreco: 10.90, dataUltimoPreco: '2026-09-01' },
  { id: 'pad_doritos', nome: 'Salgadinho de Tortilha Doritos Queijo Nacho (140g)', categoria: 'Padaria e Lanches', icone: 'biscoito', precoMedioDF: 9.90, ultimoPreco: 9.90, dataUltimoPreco: '2026-09-01' },
  { id: 'pad_ruffles', nome: 'Batata Palha Ondulada Salgadinha Ruffles Original (140g)', categoria: 'Padaria e Lanches', icone: 'biscoito', precoMedioDF: 8.90, ultimoPreco: 8.90, dataUltimoPreco: '2026-09-01' },
  { id: 'pad_cheetos', nome: 'Salgadinho de Milho Assado Cheetos Requeijão (130g)', categoria: 'Padaria e Lanches', icone: 'biscoito', precoMedioDF: 6.90, ultimoPreco: 6.90, dataUltimoPreco: '2026-09-01' },
  { id: 'pad_batata_palha', nome: 'Batata Palha Tradicional Crocante Yoki (140g)', categoria: 'Padaria e Lanches', icone: 'batata', precoMedioDF: 6.90, ultimoPreco: 6.90, dataUltimoPreco: '2026-09-01' },
  { id: 'pad_pipoca_micro', nome: 'Pipoca para Micro-ondas Sabor Manteiga Yoki (100g)', categoria: 'Padaria e Lanches', icone: 'farinha', precoMedioDF: 3.90, ultimoPreco: 3.90, dataUltimoPreco: '2026-09-01' },
  { id: 'pad_amendoim_torrado', nome: 'Amendoim Torrado Salgado sem Pele Santa Helena (150g)', categoria: 'Padaria e Lanches', icone: 'farinha', precoMedioDF: 4.90, ultimoPreco: 4.90, dataUltimoPreco: '2026-09-01' },
  { id: 'pad_castanha_caju', nome: 'Castanha de Caju Torrada e Salgada W1 Selecionada (100g)', categoria: 'Padaria e Lanches', icone: 'farinha', precoMedioDF: 12.90, ultimoPreco: 12.90, dataUltimoPreco: '2026-09-01' },
  { id: 'pad_castanha_para', nome: 'Castanha do Pará / Brasil Inteira Sem Casca (100g)', categoria: 'Padaria e Lanches', icone: 'farinha', precoMedioDF: 11.90, ultimoPreco: 11.90, dataUltimoPreco: '2026-09-01' },
  { id: 'pad_barra_cereal', nome: 'Barra de Cereal Banana com Chocolate Nutry (Caixa c/ 3)', categoria: 'Padaria e Lanches', icone: 'biscoito', precoMedioDF: 4.90, ultimoPreco: 4.90, dataUltimoPreco: '2026-09-01' },
  { id: 'pad_barra_chocolate_lacta', nome: 'Barra de Chocolate ao Leite Lacta / Nestlé (80g)', categoria: 'Padaria e Lanches', icone: 'achocolatado', precoMedioDF: 5.90, ultimoPreco: 5.90, dataUltimoPreco: '2026-09-01' },
  { id: 'pad_caixa_bombom', nome: 'Caixa de Bombons Sortidos Garoto / Nestlé (250g)', categoria: 'Padaria e Lanches', icone: 'achocolatado', precoMedioDF: 12.90, ultimoPreco: 12.90, dataUltimoPreco: '2026-09-01' },
  { id: 'pad_bala_frutas', nome: 'Bala Mastigável de Frutas Sortidas Dori (Pacote 500g)', categoria: 'Padaria e Lanches', icone: 'acucar', precoMedioDF: 6.90, ultimoPreco: 6.90, dataUltimoPreco: '2026-09-01' },
  { id: 'pad_trident', nome: 'Goma de Mascar Trident sem Açúcar Sabor Menta (Caixinha c/ 5)', categoria: 'Padaria e Lanches', icone: 'acucar', precoMedioDF: 4.50, ultimoPreco: 4.50, dataUltimoPreco: '2026-09-01' },
  { id: 'pad_sorvete_kibon_15l', nome: 'Sorvete Pote Flocos / Chocolate Cremoso Kibon (1.5 Litro)', categoria: 'Padaria e Lanches', icone: 'iogurte', precoMedioDF: 24.90, ultimoPreco: 24.90, dataUltimoPreco: '2026-09-01' },
  { id: 'pad_pao_brioche', nome: 'Pão de Forma Tipo Brioche Manteiga Bauducco (400g)', categoria: 'Padaria e Lanches', icone: 'pao', precoMedioDF: 9.90, ultimoPreco: 9.90, dataUltimoPreco: '2026-09-01' },
  { id: 'cong_lasanha_bolonhesa', nome: 'Lasanha à Bolonhesa Congelada Sadia / Seara (600g)', categoria: 'Básicos e Grãos', icone: 'macarrao', precoMedioDF: 15.90, ultimoPreco: 15.90, dataUltimoPreco: '2026-09-01' },
  { id: 'cong_lasanha_queijos', nome: 'Lasanha Quatro Queijos Congelada Sadia (600g)', categoria: 'Básicos e Grãos', icone: 'macarrao', precoMedioDF: 15.90, ultimoPreco: 15.90, dataUltimoPreco: '2026-09-01' },
  { id: 'cong_pizza_calabresa', nome: 'Pizza Congelada Sabor Calabresa Sadia (460g)', categoria: 'Básicos e Grãos', icone: 'pao', precoMedioDF: 14.90, ultimoPreco: 14.90, dataUltimoPreco: '2026-09-01' },
  { id: 'cong_pizza_mussarela', nome: 'Pizza Congelada Sabor Mussarela Perdigão (460g)', categoria: 'Básicos e Grãos', icone: 'pao', precoMedioDF: 14.90, ultimoPreco: 14.90, dataUltimoPreco: '2026-09-01' },
  { id: 'cong_hamburguer_bovino', nome: 'Hambúrguer Bovino Congelado Texas / Sadia (Caixa c/ 12 de 672g)', categoria: 'Carnes e Proteínas', icone: 'carne', precoMedioDF: 18.90, ultimoPreco: 18.90, dataUltimoPreco: '2026-09-01' },
  { id: 'cong_hamburguer_frango', nome: 'Hambúrguer de Frango Congelado Sadia (Caixa c/ 12)', categoria: 'Carnes e Proteínas', icone: 'frango', precoMedioDF: 17.90, ultimoPreco: 17.90, dataUltimoPreco: '2026-09-01' },
  { id: 'cong_nuggets_frango', nome: 'Empanado de Frango Nuggets Sadia / Seara (Pacote 300g)', categoria: 'Carnes e Proteínas', icone: 'frango', precoMedioDF: 9.90, ultimoPreco: 9.90, dataUltimoPreco: '2026-09-01' },
  { id: 'cong_batata_palito_mccain', nome: 'Batata Pré-frita Congelada Tipo Palito McCain (1.5kg)', categoria: 'Hortifrúti', icone: 'batata', precoMedioDF: 24.90, ultimoPreco: 24.90, dataUltimoPreco: '2026-09-01' },
  { id: 'cong_seleta_legumes', nome: 'Seleta de Legumes Congelados Milho Ervilha Cenoura (400g)', categoria: 'Hortifrúti', icone: 'legumes', precoMedioDF: 8.90, ultimoPreco: 8.90, dataUltimoPreco: '2026-09-01' },
  { id: 'cong_brocolis_floretes', nome: 'Brócolis em Floretes Congelados Prontos (400g)', categoria: 'Hortifrúti', icone: 'folhas', precoMedioDF: 10.90, ultimoPreco: 10.90, dataUltimoPreco: '2026-09-01' },
  { id: 'cong_acai_pote_1l', nome: 'Açaí Congelado com Guaraná Pote Cremoso (1 Litro)', categoria: 'Padaria e Lanches', icone: 'fruta', precoMedioDF: 19.90, ultimoPreco: 19.90, dataUltimoPreco: '2026-09-01' },
  { id: 'cong_pao_queijo_1kg', nome: 'Pão de Queijo Mineiro Congelado Forno de Minas (1kg)', categoria: 'Padaria e Lanches', icone: 'pao', precoMedioDF: 19.90, ultimoPreco: 19.90, dataUltimoPreco: '2026-09-01' },
  { id: 'cong_coxinhas_festa', nome: 'Mini Coxinhas de Frango para Festa Congeladas (Pacote c/ 30)', categoria: 'Padaria e Lanches', icone: 'frango', precoMedioDF: 16.90, ultimoPreco: 16.90, dataUltimoPreco: '2026-09-01' },
  { id: 'cong_bolinho_queijo', nome: 'Mini Bolinhos de Queijo para Festa Congelados (Pacote c/ 30)', categoria: 'Padaria e Lanches', icone: 'queijo', precoMedioDF: 16.90, ultimoPreco: 16.90, dataUltimoPreco: '2026-09-01' },
  { id: 'cong_massa_folhada', nome: 'Massa Folhada Laminada Congelada Arosa (Rolo 300g)', categoria: 'Padaria e Lanches', icone: 'pao', precoMedioDF: 13.90, ultimoPreco: 13.90, dataUltimoPreco: '2026-09-01' },
  { id: 'cong_massa_pastel', nome: 'Massa para Pastel Fresca Redonda / Rolo (500g)', categoria: 'Padaria e Lanches', icone: 'pao', precoMedioDF: 6.90, ultimoPreco: 6.90, dataUltimoPreco: '2026-09-01' },
  { id: 'baz_papel_aluminio', nome: 'Papel Alumínio Resistente Rolo Wyda (30cm x 7.5m)', categoria: 'Diversos', icone: 'utilidades', precoMedioDF: 6.50, ultimoPreco: 6.50, dataUltimoPreco: '2026-09-01' },
  { id: 'baz_filme_pvc', nome: 'Filme Plástico PVC Transparente Rolo para Alimentos (30m)', categoria: 'Diversos', icone: 'utilidades', precoMedioDF: 5.90, ultimoPreco: 5.90, dataUltimoPreco: '2026-09-01' },
  { id: 'baz_papel_manteiga', nome: 'Papel Manteiga para Forno e Assadeiras Rolo (5m)', categoria: 'Diversos', icone: 'utilidades', precoMedioDF: 4.90, ultimoPreco: 4.90, dataUltimoPreco: '2026-09-01' },
  { id: 'baz_saco_ziploc', nome: 'Sacos Herméticos com Fecho Zip para Congelamento (Caixa c/ 15)', categoria: 'Diversos', icone: 'utilidades', precoMedioDF: 11.90, ultimoPreco: 11.90, dataUltimoPreco: '2026-09-01' },
  { id: 'baz_copo_descartavel', nome: 'Copos Plásticos Descartáveis 200ml Transparentes (Tira c/ 100)', categoria: 'Diversos', icone: 'utilidades', precoMedioDF: 5.90, ultimoPreco: 5.90, dataUltimoPreco: '2026-09-01' },
  { id: 'baz_prato_descartavel', nome: 'Pratos Descartáveis Reforçados 15cm Brancos (Pacote c/ 10)', categoria: 'Diversos', icone: 'utilidades', precoMedioDF: 4.50, ultimoPreco: 4.50, dataUltimoPreco: '2026-09-01' },
  { id: 'baz_guardanapo_folha_dup', nome: 'Guardanapo de Papel Folha Dupla Grande Snob (Pacote c/ 50)', categoria: 'Diversos', icone: 'papel', precoMedioDF: 4.80, ultimoPreco: 4.80, dataUltimoPreco: '2026-09-01' },
  { id: 'baz_palito_dente', nome: 'Palitos de Dente em Madeira Roliços (Caixa c/ 100 unidades)', categoria: 'Diversos', icone: 'utilidades', precoMedioDF: 2.20, ultimoPreco: 2.20, dataUltimoPreco: '2026-09-01' },
  { id: 'baz_palito_churrasco', nome: 'Espetos de Bambu para Churrasco 25cm (Pacote c/ 50)', categoria: 'Diversos', icone: 'utilidades', precoMedioDF: 4.90, ultimoPreco: 4.90, dataUltimoPreco: '2026-09-01' },
  { id: 'baz_fosforo', nome: 'Fósforos de Segurança Longos Fiat Lux (Pacote c/ 10 maços)', categoria: 'Diversos', icone: 'utilidades', precoMedioDF: 5.50, ultimoPreco: 5.50, dataUltimoPreco: '2026-09-01' },
  { id: 'baz_isqueiro_bic', nome: 'Isqueiro Descartável Maxi Bic Original', categoria: 'Diversos', icone: 'utilidades', precoMedioDF: 6.90, ultimoPreco: 6.90, dataUltimoPreco: '2026-09-01' },
  { id: 'baz_velas_brancas', nome: 'Velas Brancas Tradicionais Votivas (Pacote c/ 8 velas)', categoria: 'Diversos', icone: 'utilidades', precoMedioDF: 8.50, ultimoPreco: 8.50, dataUltimoPreco: '2026-09-01' },
  { id: 'baz_carvao_3kg', nome: 'Carvão Vegetal para Churrasco Saco (3kg)', categoria: 'Diversos', icone: 'utilidades', precoMedioDF: 15.90, ultimoPreco: 15.90, dataUltimoPreco: '2026-09-01' },
  { id: 'baz_acendedor_carvao', nome: 'Acendedor Sólido em Cubos para Churrasqueira (Caixa c/ 8)', categoria: 'Diversos', icone: 'utilidades', precoMedioDF: 7.90, ultimoPreco: 7.90, dataUltimoPreco: '2026-09-01' },
  { id: 'baz_pilha_aa', nome: 'Pilhas Alcalinas Pequenas AA Duracell (Cartela c/ 4 unidades)', categoria: 'Diversos', icone: 'utilidades', precoMedioDF: 19.90, ultimoPreco: 19.90, dataUltimoPreco: '2026-09-01' },
  { id: 'baz_pilha_aaa', nome: 'Pilhas Alcalinas Palito AAA Duracell (Cartela c/ 4 unidades)', categoria: 'Diversos', icone: 'utilidades', precoMedioDF: 19.90, ultimoPreco: 19.90, dataUltimoPreco: '2026-09-01' },
  { id: 'baz_lampada_led_9w', nome: 'Lâmpada LED Bulbo 9W Bivolt Luz Branca 6500K Elgin / Philips', categoria: 'Diversos', icone: 'utilidades', precoMedioDF: 7.90, ultimoPreco: 7.90, dataUltimoPreco: '2026-09-01' },
  { id: 'baz_filtro_cafe_103', nome: 'Filtro de Papel para Café Melitta Tamanho 103 (Caixa c/ 30)', categoria: 'Básicos e Grãos', icone: 'cafe', precoMedioDF: 5.20, ultimoPreco: 5.20, dataUltimoPreco: '2026-09-01' },
  { id: 'baz_pano_prato', nome: 'Pano de Prato Atoalhado para Cozinha 100% Algodão', categoria: 'Diversos', icone: 'papel', precoMedioDF: 6.90, ultimoPreco: 6.90, dataUltimoPreco: '2026-09-01' },
  { id: 'pet_racao_cao_adulto_3kg', nome: 'Ração Seca para Cães Adultos Carne e Frango Pedigree / Golden (3kg)', categoria: 'Diversos', icone: 'pet', precoMedioDF: 46.90, ultimoPreco: 46.90, dataUltimoPreco: '2026-09-01' },
  { id: 'pet_racao_cao_filhote', nome: 'Ração para Cães Filhotes Porte Médio Golden (3kg)', categoria: 'Diversos', icone: 'pet', precoMedioDF: 49.90, ultimoPreco: 49.90, dataUltimoPreco: '2026-09-01' },
  { id: 'pet_sache_cao', nome: 'Ração Úmida para Cães Sachê Pedigree Carne ao Molho (100g)', categoria: 'Diversos', icone: 'pet', precoMedioDF: 3.20, ultimoPreco: 3.20, dataUltimoPreco: '2026-09-01' },
  { id: 'pet_bifinho_cao', nome: 'Petisco Bifinho para Cães Keldog Sabor Carne (Pacote 100g)', categoria: 'Diversos', icone: 'pet', precoMedioDF: 5.50, ultimoPreco: 5.50, dataUltimoPreco: '2026-09-01' },
  { id: 'pet_racao_gato_1kg', nome: 'Ração Seca para Gatos Castrados Salmão Whiskas / Golden (1kg)', categoria: 'Diversos', icone: 'pet', precoMedioDF: 24.90, ultimoPreco: 24.90, dataUltimoPreco: '2026-09-01' },
  { id: 'pet_sache_gato', nome: 'Ração Úmida para Gatos Sachê Whiskas Peixe (85g)', categoria: 'Diversos', icone: 'pet', precoMedioDF: 3.10, ultimoPreco: 3.10, dataUltimoPreco: '2026-09-01' },
  { id: 'pet_petisco_gato', nome: 'Petisco Dreamies Crocante por Fora Macio por Dentro Gatos (40g)', categoria: 'Diversos', icone: 'pet', precoMedioDF: 6.50, ultimoPreco: 6.50, dataUltimoPreco: '2026-09-01' },
  { id: 'pet_areia_gato_4kg', nome: 'Areia Sanitária Higiênica Pipicat Tradicional para Gatos (4kg)', categoria: 'Diversos', icone: 'pet', precoMedioDF: 13.90, ultimoPreco: 13.90, dataUltimoPreco: '2026-09-01' },
  { id: 'pet_tapete_higienico', nome: 'Tapete Higiênico Descartável para Cães (Pacote c/ 30 unidades)', categoria: 'Diversos', icone: 'pet', precoMedioDF: 49.90, ultimoPreco: 49.90, dataUltimoPreco: '2026-09-01' },
  { id: 'pet_shampoo_pet', nome: 'Shampoo Neutro para Cães e Gatos Antipulgas Sanol (500ml)', categoria: 'Diversos', icone: 'pet', precoMedioDF: 16.90, ultimoPreco: 16.90, dataUltimoPreco: '2026-09-01' },
  { id: 'pad_pao_australiano', nome: 'Pão Australiano com Mel e Cacau Tipo Outback (Pacote c/ 3)', categoria: 'Padaria e Lanches', icone: 'pao', precoMedioDF: 11.90, ultimoPreco: 11.90, dataUltimoPreco: '2026-09-01' },
  { id: 'pad_croissant_manteiga', nome: 'Croissants Congelados Tradicionais Folhados (Pacote c/ 4)', categoria: 'Padaria e Lanches', icone: 'pao', precoMedioDF: 14.90, ultimoPreco: 14.90, dataUltimoPreco: '2026-09-01' },
  { id: 'pad_panetone_frutas', nome: 'Panetone Tradicional de Frutas Cristalizadas / Chocotone (400g)', categoria: 'Padaria e Lanches', icone: 'pao', precoMedioDF: 19.90, ultimoPreco: 19.90, dataUltimoPreco: '2026-09-01' },
  { id: 'beb_cerpa_export', nome: 'Cerveja Cerpa Export Premium Garrafa (350ml)', categoria: 'Bebidas', icone: 'cerveja', precoMedioDF: 8.90, ultimoPreco: 8.90, dataUltimoPreco: '2026-09-01' },
  { id: 'beb_suco_caju_conc', nome: 'Suco Concentrado de Caju Garrafa Maguary (500ml)', categoria: 'Bebidas', icone: 'suco', precoMedioDF: 6.90, ultimoPreco: 6.90, dataUltimoPreco: '2026-09-01' },
  { id: 'c_picanha_maturatta', nome: 'Carne Picanha Bovina Maturatta / Bassi Selecionada (kg)', categoria: 'Carnes e Proteínas', icone: 'carne', precoMedioDF: 74.90, ultimoPreco: 74.90, dataUltimoPreco: '2026-09-01' },
  { id: 'c_costela_porco_bbq', nome: 'Costelinha Suína Temperada com Molho Barbecue Resfriada (kg)', categoria: 'Carnes e Proteínas', icone: 'costela', precoMedioDF: 29.90, ultimoPreco: 29.90, dataUltimoPreco: '2026-09-01' },
  { id: 'l_queijo_mascarpone', nome: 'Queijo Tipo Mascarpone Italiano Pote (250g)', categoria: 'Laticínios e Frios', icone: 'queijo', precoMedioDF: 26.90, ultimoPreco: 26.90, dataUltimoPreco: '2026-09-01' },
  { id: 'b_alho_frito', nome: 'Alho Frito Dourado e Crocante em Pote Prático (150g)', categoria: 'Básicos e Grãos', icone: 'alho', precoMedioDF: 8.90, ultimoPreco: 8.90, dataUltimoPreco: '2026-09-01' },
  { id: 'b_cebola_crispy', nome: 'Cebola Crispy Crocante em Pote para Hambúrguer e Salada (100g)', categoria: 'Básicos e Grãos', icone: 'cebola', precoMedioDF: 9.90, ultimoPreco: 9.90, dataUltimoPreco: '2026-09-01' },
  { id: 'b_chimichurri_seco', nome: 'Tempero Chimichurri sem Pimenta Desidratado (100g)', categoria: 'Básicos e Grãos', icone: 'folhas', precoMedioDF: 6.50, ultimoPreco: 6.50, dataUltimoPreco: '2026-09-01' },
  { id: 'b_lemon_pepper', nome: 'Tempero Lemon Pepper com Raspas de Limão e Pimenta (100g)', categoria: 'Básicos e Grãos', icone: 'fruta', precoMedioDF: 7.50, ultimoPreco: 7.50, dataUltimoPreco: '2026-09-01' },
  { id: 'b_paprica_defumada', nome: 'Páprica Doce / Defumada Espanhola Pote (100g)', categoria: 'Básicos e Grãos', icone: 'legumes', precoMedioDF: 6.90, ultimoPreco: 6.90, dataUltimoPreco: '2026-09-01' },
  { id: 'b_oregano_sache', nome: 'Orégano Desidratado Aromático Kitano (Pacote 50g)', categoria: 'Básicos e Grãos', icone: 'folhas', precoMedioDF: 4.50, ultimoPreco: 4.50, dataUltimoPreco: '2026-09-01' },
  { id: 'b_canela_po_sache', nome: 'Canela em Pó Pura Aromática Kitano (Pacote 50g)', categoria: 'Básicos e Grãos', icone: 'farinha', precoMedioDF: 4.20, ultimoPreco: 4.20, dataUltimoPreco: '2026-09-01' },

  // --- HORTIFRÚTI EXPANDIDO ---
  { id: 'h_mexerica_ponkan', nome: 'Mexerica / Tangerina Ponkan Doce (kg)', categoria: 'Hortifrúti', icone: 'fruta', precoMedioDF: 5.90, ultimoPreco: 5.90, dataUltimoPreco: '2026-09-09' },
  { id: 'h_laranja_lima', nome: 'Laranja Lima Suave para Bebês e Sucos (kg)', categoria: 'Hortifrúti', icone: 'fruta', precoMedioDF: 6.90, ultimoPreco: 6.90, dataUltimoPreco: '2026-09-09' },
  { id: 'h_uva_italia', nome: 'Uva Itália / Rubi Selecionada (kg)', categoria: 'Hortifrúti', icone: 'fruta', precoMedioDF: 10.90, ultimoPreco: 10.90, dataUltimoPreco: '2026-09-09' },
  { id: 'h_melao_cantaloupe', nome: 'Melão Cantaloupe / Orange Doce (kg)', categoria: 'Hortifrúti', icone: 'fruta', precoMedioDF: 8.90, ultimoPreco: 8.90, dataUltimoPreco: '2026-09-09' },
  { id: 'h_pera_rocha', nome: 'Pêra Portuguesa Rocha Macia (kg)', categoria: 'Hortifrúti', icone: 'fruta', precoMedioDF: 14.90, ultimoPreco: 14.90, dataUltimoPreco: '2026-09-09' },
  { id: 'h_goiaba_branca', nome: 'Goiaba Branca Selecionada (kg)', categoria: 'Hortifrúti', icone: 'fruta', precoMedioDF: 7.50, ultimoPreco: 7.50, dataUltimoPreco: '2026-09-09' },
  { id: 'h_figo_fresco', nome: 'Figo Roxo Fresco Selecionado (Bandeja 200g)', categoria: 'Hortifrúti', icone: 'fruta', precoMedioDF: 12.90, ultimoPreco: 12.90, dataUltimoPreco: '2026-09-09' },
  { id: 'h_acerola_fresca', nome: 'Acerola Fresca Selecionada (Bandeja 500g)', categoria: 'Hortifrúti', icone: 'fruta', precoMedioDF: 7.90, ultimoPreco: 7.90, dataUltimoPreco: '2026-09-09' },
  { id: 'h_caju_fresco', nome: 'Caju Fresco do Nordeste (Bandeja c/ 4 unidades)', categoria: 'Hortifrúti', icone: 'fruta', precoMedioDF: 9.90, ultimoPreco: 9.90, dataUltimoPreco: '2026-09-09' },
  { id: 'h_abobora_moranga', nome: 'Abóbora Moranga Inteira para Rechear (kg)', categoria: 'Hortifrúti', icone: 'legumes', precoMedioDF: 4.50, ultimoPreco: 4.50, dataUltimoPreco: '2026-09-09' },
  { id: 'h_mandioca_manteiga', nome: 'Mandioca Manteiga Amarela Descascada (kg)', categoria: 'Hortifrúti', icone: 'legumes', precoMedioDF: 6.50, ultimoPreco: 6.50, dataUltimoPreco: '2026-09-09' },
  { id: 'h_jilo', nome: 'Jiló Redondo Fresco Selecionado (kg)', categoria: 'Hortifrúti', icone: 'legumes', precoMedioDF: 5.90, ultimoPreco: 5.90, dataUltimoPreco: '2026-09-09' },
  { id: 'h_maxixe', nome: 'Maxixe Fresco do Cerrado (kg)', categoria: 'Hortifrúti', icone: 'legumes', precoMedioDF: 8.90, ultimoPreco: 8.90, dataUltimoPreco: '2026-09-09' },
  { id: 'h_rabanete', nome: 'Rabanete Fresco Crocante (Maço)', categoria: 'Hortifrúti', icone: 'legumes', precoMedioDF: 3.90, ultimoPreco: 3.90, dataUltimoPreco: '2026-09-09' },
  { id: 'h_nabo', nome: 'Nabo Branco Fresco (kg)', categoria: 'Hortifrúti', icone: 'legumes', precoMedioDF: 5.50, ultimoPreco: 5.50, dataUltimoPreco: '2026-09-09' },
  { id: 'h_ervilha_torta', nome: 'Ervilha Torta Fresca em Vagens (kg)', categoria: 'Hortifrúti', icone: 'legumes', precoMedioDF: 14.90, ultimoPreco: 14.90, dataUltimoPreco: '2026-09-09' },
  { id: 'h_alface_lisa', nome: 'Alface Lisa Hidropônica Higienizada (Maço)', categoria: 'Hortifrúti', icone: 'folhas', precoMedioDF: 3.50, ultimoPreco: 3.50, dataUltimoPreco: '2026-09-09' },
  { id: 'h_alface_roxa', nome: 'Alface Roxa Hidropônica (Maço)', categoria: 'Hortifrúti', icone: 'folhas', precoMedioDF: 3.80, ultimoPreco: 3.80, dataUltimoPreco: '2026-09-09' },
  { id: 'h_escarola', nome: 'Chicória / Escarola Fresca (Maço)', categoria: 'Hortifrúti', icone: 'folhas', precoMedioDF: 3.50, ultimoPreco: 3.50, dataUltimoPreco: '2026-09-09' },
  { id: 'h_almeirao', nome: 'Almeirão Fresco em Folhas (Maço)', categoria: 'Hortifrúti', icone: 'folhas', precoMedioDF: 3.50, ultimoPreco: 3.50, dataUltimoPreco: '2026-09-09' },
  { id: 'h_salvia', nome: 'Sálvia Fresca Aromática (Bandeja 30g)', categoria: 'Hortifrúti', icone: 'folhas', precoMedioDF: 4.20, ultimoPreco: 4.20, dataUltimoPreco: '2026-09-09' },
  { id: 'h_erva_doce_bulbo', nome: 'Erva Doce / Funcho Fresco com Bulbo (Unidade)', categoria: 'Hortifrúti', icone: 'folhas', precoMedioDF: 6.90, ultimoPreco: 6.90, dataUltimoPreco: '2026-09-09' },
  { id: 'h_moyashi', nome: 'Broto de Feijão Moyashi Fresco (Bandeja 250g)', categoria: 'Hortifrúti', icone: 'legumes', precoMedioDF: 5.90, ultimoPreco: 5.90, dataUltimoPreco: '2026-09-09' },

  // --- CARNES E PROTEÍNAS EXPANDIDO ---
  { id: 'c_prime_rib', nome: 'Filé de Costela Bovina (Ancho / Prime Rib) (kg)', categoria: 'Carnes e Proteínas', icone: 'carne', precoMedioDF: 56.90, ultimoPreco: 56.90, dataUltimoPreco: '2026-09-09' },
  { id: 'c_paleta_osso', nome: 'Paleta Bovina com Osso para Panela (kg)', categoria: 'Carnes e Proteínas', icone: 'carne', precoMedioDF: 27.90, ultimoPreco: 27.90, dataUltimoPreco: '2026-09-09' },
  { id: 'c_capa_file', nome: 'Capa de Filé Bovina Especial (kg)', categoria: 'Carnes e Proteínas', icone: 'carne', precoMedioDF: 28.90, ultimoPreco: 28.90, dataUltimoPreco: '2026-09-09' },
  { id: 'c_chambaril', nome: 'Músculo Traseiro Bovino com Osso / Chambaril (kg)', categoria: 'Carnes e Proteínas', icone: 'carne', precoMedioDF: 25.90, ultimoPreco: 25.90, dataUltimoPreco: '2026-09-09' },
  { id: 'c_picanha_suina', nome: 'Picanha Suína Temperada para Churrasco (kg)', categoria: 'Carnes e Proteínas', icone: 'carne', precoMedioDF: 26.90, ultimoPreco: 26.90, dataUltimoPreco: '2026-09-09' },
  { id: 'c_barriga_pururuca', nome: 'Barriga de Porco Suína Especial para Pururuca (kg)', categoria: 'Carnes e Proteínas', icone: 'carne', precoMedioDF: 21.90, ultimoPreco: 21.90, dataUltimoPreco: '2026-09-09' },
  { id: 'c_joelho_porco', nome: 'Joelho de Porco (Eisbein) Defumado / Fresco (kg)', categoria: 'Carnes e Proteínas', icone: 'carne', precoMedioDF: 19.90, ultimoPreco: 19.90, dataUltimoPreco: '2026-09-09' },
  { id: 'c_copa_lombo', nome: 'Copa Lombo Suíno em Bifes Macios (kg)', categoria: 'Carnes e Proteínas', icone: 'carne', precoMedioDF: 22.90, ultimoPreco: 22.90, dataUltimoPreco: '2026-09-09' },
  { id: 'c_ling_pernil_ervas', nome: 'Linguiça de Pernil com Ervas Finas Artesanal (kg)', categoria: 'Carnes e Proteínas', icone: 'linguica', precoMedioDF: 27.90, ultimoPreco: 27.90, dataUltimoPreco: '2026-09-09' },
  { id: 'c_ling_fina_apimentada', nome: 'Linguiça Fina Apimentada para Churrasco (kg)', categoria: 'Carnes e Proteínas', icone: 'linguica', precoMedioDF: 24.90, ultimoPreco: 24.90, dataUltimoPreco: '2026-09-09' },
  { id: 'c_galinha_caipira', nome: 'Galinha Caipira Inteira Limpa Congelada (kg)', categoria: 'Carnes e Proteínas', icone: 'frango', precoMedioDF: 18.90, ultimoPreco: 18.90, dataUltimoPreco: '2026-09-09' },
  { id: 'c_frango_desfiado_vapza', nome: 'Frango Desfiado Cozido a Vácuo Vapza (400g)', categoria: 'Carnes e Proteínas', icone: 'frango', precoMedioDF: 19.90, ultimoPreco: 19.90, dataUltimoPreco: '2026-09-09' },
  { id: 'c_pescada_branca', nome: 'Filé de Pescada Branca sem Pele Congelado (800g)', categoria: 'Carnes e Proteínas', icone: 'peixe', precoMedioDF: 29.90, ultimoPreco: 29.90, dataUltimoPreco: '2026-09-09' },
  { id: 'c_panga_file', nome: 'Filé de Panga Congelado sem Espinhas (800g)', categoria: 'Carnes e Proteínas', icone: 'peixe', precoMedioDF: 21.90, ultimoPreco: 21.90, dataUltimoPreco: '2026-09-09' },
  { id: 'c_robalo_file', nome: 'Filé de Robalo Fresco em Postas (kg)', categoria: 'Carnes e Proteínas', icone: 'peixe', precoMedioDF: 69.90, ultimoPreco: 69.90, dataUltimoPreco: '2026-09-09' },
  { id: 'c_mexilhao_sem_casca', nome: 'Mexilhão / Marisco sem Casca Cozido Congelado (400g)', categoria: 'Carnes e Proteínas', icone: 'peixe', precoMedioDF: 24.90, ultimoPreco: 24.90, dataUltimoPreco: '2026-09-09' },
  { id: 'c_kani_kama', nome: 'Kani Kama Bastonetes de Siri Congelados (250g)', categoria: 'Carnes e Proteínas', icone: 'peixe', precoMedioDF: 11.90, ultimoPreco: 11.90, dataUltimoPreco: '2026-09-09' },

  // --- BÁSICOS E GRÃOS EXPANDIDO ---
  { id: 'b_arroz_7_graos', nome: 'Arroz 7 Grãos Integrais Selecionados (500g)', categoria: 'Básicos e Grãos', icone: 'arroz_integral', precoMedioDF: 8.90, ultimoPreco: 8.90, dataUltimoPreco: '2026-09-09' },
  { id: 'b_arroz_preto', nome: 'Arroz Preto / Vermelho Nobre Ruzene (500g)', categoria: 'Básicos e Grãos', icone: 'arroz_integral', precoMedioDF: 14.90, ultimoPreco: 14.90, dataUltimoPreco: '2026-09-09' },
  { id: 'b_feijao_rajado', nome: 'Feijão Rajado Tipo 1 Caldo Claro (1kg)', categoria: 'Básicos e Grãos', icone: 'feijao_preto', precoMedioDF: 9.50, ultimoPreco: 9.50, dataUltimoPreco: '2026-09-09' },
  { id: 'b_feijao_verde', nome: 'Feijão Verde em Grãos Fresco / Congelado (500g)', categoria: 'Básicos e Grãos', icone: 'feijao', precoMedioDF: 9.90, ultimoPreco: 9.90, dataUltimoPreco: '2026-09-09' },
  { id: 'b_macarrao_ninho', nome: 'Macarrão Ninho de Sêmola com Ovos (500g)', categoria: 'Básicos e Grãos', icone: 'macarrao', precoMedioDF: 5.90, ultimoPreco: 5.90, dataUltimoPreco: '2026-09-09' },
  { id: 'b_macarrao_gravatinha', nome: 'Macarrão Gravatinha / Farfalle Barilla (500g)', categoria: 'Básicos e Grãos', icone: 'macarrao', precoMedioDF: 6.90, ultimoPreco: 6.90, dataUltimoPreco: '2026-09-09' },
  { id: 'b_macarrao_penne_barilla', nome: 'Macarrão Penne Rigate Barilla (500g)', categoria: 'Básicos e Grãos', icone: 'macarrao', precoMedioDF: 7.90, ultimoPreco: 7.90, dataUltimoPreco: '2026-09-09' },
  { id: 'b_macarrao_talharim', nome: 'Macarrão Talharim Caseiro com Ovos (500g)', categoria: 'Básicos e Grãos', icone: 'macarrao', precoMedioDF: 6.50, ultimoPreco: 6.50, dataUltimoPreco: '2026-09-09' },
  { id: 'b_massa_lasanha_seca', nome: 'Massa Seca Direto ao Forno para Lasanha Barilla (500g)', categoria: 'Básicos e Grãos', icone: 'macarrao', precoMedioDF: 9.90, ultimoPreco: 9.90, dataUltimoPreco: '2026-09-09' },
  { id: 'b_miojo_pack', nome: 'Macarrão Instantâneo Nissin Miojo Galinha Caipira (Pack c/ 5)', categoria: 'Básicos e Grãos', icone: 'macarrao', precoMedioDF: 8.90, ultimoPreco: 8.90, dataUltimoPreco: '2026-09-09' },
  { id: 'b_oleo_girassol', nome: 'Óleo de Girassol Refinado Puro Liza (900ml)', categoria: 'Básicos e Grãos', icone: 'oleo', precoMedioDF: 8.90, ultimoPreco: 8.90, dataUltimoPreco: '2026-09-09' },
  { id: 'b_oleo_milho', nome: 'Óleo de Milho Puro Especial Mazola (900ml)', categoria: 'Básicos e Grãos', icone: 'oleo', precoMedioDF: 9.50, ultimoPreco: 9.50, dataUltimoPreco: '2026-09-09' },
  { id: 'b_oleo_canola', nome: 'Óleo de Canola Puro Saudável Salada (900ml)', categoria: 'Básicos e Grãos', icone: 'oleo', precoMedioDF: 10.90, ultimoPreco: 10.90, dataUltimoPreco: '2026-09-09' },
  { id: 'b_oleo_coco_copra', nome: 'Óleo de Coco Extra Virgem Prensado a Frio Copra (500ml)', categoria: 'Básicos e Grãos', icone: 'oleo', precoMedioDF: 29.90, ultimoPreco: 29.90, dataUltimoPreco: '2026-09-09' },
  { id: 'b_azeite_dende', nome: 'Azeite de Dendê Puro Tradicional Baiano (200ml)', categoria: 'Básicos e Grãos', icone: 'oleo', precoMedioDF: 7.90, ultimoPreco: 7.90, dataUltimoPreco: '2026-09-09' },
  { id: 'b_cafe_graos_espresso', nome: 'Café em Grãos Espresso Gourmet 100% Arábica (500g)', categoria: 'Básicos e Grãos', icone: 'cafe', precoMedioDF: 32.90, ultimoPreco: 32.90, dataUltimoPreco: '2026-09-09' },
  { id: 'b_cafe_capsula_lor', nome: 'Café em Cápsulas Compatíveis Nespresso L\'Or (Caixa c/ 10)', categoria: 'Básicos e Grãos', icone: 'cafe', precoMedioDF: 21.90, ultimoPreco: 21.90, dataUltimoPreco: '2026-09-09' },
  { id: 'b_cafe_descafeinado', nome: 'Café Descafeinado Moído a Vácuo Melitta (500g)', categoria: 'Básicos e Grãos', icone: 'cafe', precoMedioDF: 22.90, ultimoPreco: 22.90, dataUltimoPreco: '2026-09-09' },
  { id: 'b_farinha_aveia', nome: 'Farinha de Aveia Fina Integral Quaker (170g)', categoria: 'Básicos e Grãos', icone: 'farinha', precoMedioDF: 5.90, ultimoPreco: 5.90, dataUltimoPreco: '2026-09-09' },
  { id: 'b_farelo_aveia', nome: 'Farelo de Aveia Rico em Fibras Oat Bran (170g)', categoria: 'Básicos e Grãos', icone: 'farinha', precoMedioDF: 6.50, ultimoPreco: 6.50, dataUltimoPreco: '2026-09-09' },
  { id: 'b_farinha_amendoas', nome: 'Farinha de Amêndoas Pura Low Carb (200g)', categoria: 'Básicos e Grãos', icone: 'farinha', precoMedioDF: 16.90, ultimoPreco: 16.90, dataUltimoPreco: '2026-09-09' },
  { id: 'b_farinha_arroz', nome: 'Farinha de Arroz sem Glúten Urbano (1kg)', categoria: 'Básicos e Grãos', icone: 'farinha', precoMedioDF: 6.90, ultimoPreco: 6.90, dataUltimoPreco: '2026-09-09' },
  { id: 'b_amido_maizena', nome: 'Amido de Milho Maizena Tradicional (500g)', categoria: 'Básicos e Grãos', icone: 'farinha', precoMedioDF: 6.90, ultimoPreco: 6.90, dataUltimoPreco: '2026-09-09' },
  { id: 'b_acucar_mascavo', nome: 'Açúcar Mascavo Natural sem Conservantes (1kg)', categoria: 'Básicos e Grãos', icone: 'acucar', precoMedioDF: 8.90, ultimoPreco: 8.90, dataUltimoPreco: '2026-09-09' },
  { id: 'b_acucar_demerara', nome: 'Açúcar Demerara Natural União (1kg)', categoria: 'Básicos e Grãos', icone: 'acucar', precoMedioDF: 6.50, ultimoPreco: 6.50, dataUltimoPreco: '2026-09-09' },
  { id: 'b_adocante_sucralose', nome: 'Adoçante Líquido Sucralose Linea (75ml)', categoria: 'Básicos e Grãos', icone: 'acucar', precoMedioDF: 9.90, ultimoPreco: 9.90, dataUltimoPreco: '2026-09-09' },
  { id: 'b_adocante_stevia', nome: 'Adoçante Stevia 100% Natural Gotas Color Andina (60ml)', categoria: 'Básicos e Grãos', icone: 'acucar', precoMedioDF: 12.90, ultimoPreco: 12.90, dataUltimoPreco: '2026-09-09' },
  { id: 'b_sal_rosa_himalaia', nome: 'Sal Rosa do Himalaia Fino / Grosso (500g)', categoria: 'Básicos e Grãos', icone: 'sal', precoMedioDF: 7.90, ultimoPreco: 7.90, dataUltimoPreco: '2026-09-09' },
  { id: 'b_alho_sal_triturado', nome: 'Tempero Alho e Sal Triturado Pronto Pote (500g)', categoria: 'Básicos e Grãos', icone: 'alho', precoMedioDF: 6.90, ultimoPreco: 6.90, dataUltimoPreco: '2026-09-09' },
  { id: 'b_caldo_knorr', nome: 'Caldo de Galinha / Carne em Cubos Knorr (Caixa c/ 6 unidades)', categoria: 'Básicos e Grãos', icone: 'sal', precoMedioDF: 3.50, ultimoPreco: 3.50, dataUltimoPreco: '2026-09-09' },
  { id: 'b_louro_folhas', nome: 'Louro em Folhas Selecionadas Kitano (Pacote 10g)', categoria: 'Básicos e Grãos', icone: 'folhas', precoMedioDF: 3.20, ultimoPreco: 3.20, dataUltimoPreco: '2026-09-09' },
  { id: 'b_colorau_po', nome: 'Colorífico / Colorau com Urucum em Pó (100g)', categoria: 'Básicos e Grãos', icone: 'legumes', precoMedioDF: 3.50, ultimoPreco: 3.50, dataUltimoPreco: '2026-09-09' },
  { id: 'b_cominho_po', nome: 'Cominho em Pó Puro Aromático (100g)', categoria: 'Básicos e Grãos', icone: 'farinha', precoMedioDF: 4.90, ultimoPreco: 4.90, dataUltimoPreco: '2026-09-09' },
  { id: 'b_pimenta_reino_po', nome: 'Pimenta do Reino Preta Moída Pura Kitano (50g)', categoria: 'Básicos e Grãos', icone: 'farinha', precoMedioDF: 5.50, ultimoPreco: 5.50, dataUltimoPreco: '2026-09-09' },
  { id: 'b_curcuma_po', nome: 'Açafrão da Terra / Cúrcuma Pura em Pó (100g)', categoria: 'Básicos e Grãos', icone: 'farinha', precoMedioDF: 5.90, ultimoPreco: 5.90, dataUltimoPreco: '2026-09-09' },
  { id: 'b_curry_po', nome: 'Curry em Pó Tradicional Indiano (100g)', categoria: 'Básicos e Grãos', icone: 'farinha', precoMedioDF: 6.50, ultimoPreco: 6.50, dataUltimoPreco: '2026-09-09' },
  { id: 'b_tempero_baiano', nome: 'Tempero Baiano Especial sem Pimenta (100g)', categoria: 'Básicos e Grãos', icone: 'farinha', precoMedioDF: 4.80, ultimoPreco: 4.80, dataUltimoPreco: '2026-09-09' },
  { id: 'b_cravo_india', nome: 'Cravo da Índia em Flor Kitano (20g)', categoria: 'Básicos e Grãos', icone: 'farinha', precoMedioDF: 4.90, ultimoPreco: 4.90, dataUltimoPreco: '2026-09-09' },
  { id: 'b_canela_pau', nome: 'Canela em Casca / Pau Aromática (30g)', categoria: 'Básicos e Grãos', icone: 'farinha', precoMedioDF: 5.20, ultimoPreco: 5.20, dataUltimoPreco: '2026-09-09' },
  { id: 'b_noz_moscada', nome: 'Noz Moscada Inteira com Ralador (2 unidades)', categoria: 'Básicos e Grãos', icone: 'farinha', precoMedioDF: 6.90, ultimoPreco: 6.90, dataUltimoPreco: '2026-09-09' },
  { id: 'b_pimenta_mendez', nome: 'Molho de Pimenta Cremosa Mendez Tradicional (215ml)', categoria: 'Básicos e Grãos', icone: 'legumes', precoMedioDF: 14.90, ultimoPreco: 14.90, dataUltimoPreco: '2026-09-09' },
  { id: 'b_molho_alho_kenko', nome: 'Molho de Alho Cremoso com Ervas Kenko (200ml)', categoria: 'Básicos e Grãos', icone: 'alho', precoMedioDF: 6.50, ultimoPreco: 6.50, dataUltimoPreco: '2026-09-09' },
  { id: 'b_molho_tartaro', nome: 'Molho Tártaro Cremoso para Saladas e Peixes Fugini (200g)', categoria: 'Básicos e Grãos', icone: 'oleo', precoMedioDF: 7.90, ultimoPreco: 7.90, dataUltimoPreco: '2026-09-09' },
  { id: 'b_leite_coco_sococo', nome: 'Leite de Coco Tradicional Sococo (Garrafinha 200ml)', categoria: 'Básicos e Grãos', icone: 'leite', precoMedioDF: 4.90, ultimoPreco: 4.90, dataUltimoPreco: '2026-09-09' },
  { id: 'b_coco_ralado_sococo', nome: 'Coco Ralado Úmido e Adoçado Sococo (100g)', categoria: 'Básicos e Grãos', icone: 'farinha', precoMedioDF: 4.50, ultimoPreco: 4.50, dataUltimoPreco: '2026-09-09' },
  { id: 'b_gelatina_royal', nome: 'Gelatina em Pó Sabores Sortidos Royal (Pacote 25g)', categoria: 'Básicos e Grãos', icone: 'acucar', precoMedioDF: 2.20, ultimoPreco: 2.20, dataUltimoPreco: '2026-09-09' },
  { id: 'b_goiabada_cascao', nome: 'Goiabada Cascão em Barra Predilecta (500g)', categoria: 'Básicos e Grãos', icone: 'fruta', precoMedioDF: 7.90, ultimoPreco: 7.90, dataUltimoPreco: '2026-09-09' },
  { id: 'b_pacoca_rolha', nome: 'Paçoca de Amendoim Tipo Rolha Santa Helena (Pote c/ 30)', categoria: 'Básicos e Grãos', icone: 'farinha', precoMedioDF: 16.90, ultimoPreco: 16.90, dataUltimoPreco: '2026-09-09' },
  { id: 'b_nutella_350g', nome: 'Creme de Avelã com Cacau Nutella Ferrero Pote (350g)', categoria: 'Básicos e Grãos', icone: 'achocolatado', precoMedioDF: 24.90, ultimoPreco: 24.90, dataUltimoPreco: '2026-09-09' },

  // --- LATICÍNIOS E FRIOS EXPANDIDO ---
  { id: 'l_mussarela_peca', nome: 'Queijo Mussarela Fresco Peça / Pedaço (kg)', categoria: 'Laticínios e Frios', icone: 'queijo', precoMedioDF: 38.90, ultimoPreco: 38.90, dataUltimoPreco: '2026-09-09' },
  { id: 'l_queijo_minas_padrao', nome: 'Queijo Minas Meia Cura Padrão Tradicional (Peça 500g)', categoria: 'Laticínios e Frios', icone: 'queijo', precoMedioDF: 26.90, ultimoPreco: 26.90, dataUltimoPreco: '2026-09-09' },
  { id: 'l_queijo_emmental', nome: 'Queijo Tipo Emmental / Suíço Fatiado (150g)', categoria: 'Laticínios e Frios', icone: 'queijo', precoMedioDF: 17.90, ultimoPreco: 17.90, dataUltimoPreco: '2026-09-09' },
  { id: 'l_mozzarella_bufala', nome: 'Queijo Mozzarella de Búfala em Bolas Bom Destino (Pote 250g)', categoria: 'Laticínios e Frios', icone: 'queijo', precoMedioDF: 18.90, ultimoPreco: 18.90, dataUltimoPreco: '2026-09-09' },
  { id: 'l_catupiry_bisnaga', nome: 'Requeijão Culinário Original Catupiry Bisnaga (410g)', categoria: 'Laticínios e Frios', icone: 'manteiga', precoMedioDF: 18.90, ultimoPreco: 18.90, dataUltimoPreco: '2026-09-09' },
  { id: 'l_requeijao_barra', nome: 'Requeijão de Corte em Barra Mineiro Tirolez (500g)', categoria: 'Laticínios e Frios', icone: 'queijo', precoMedioDF: 19.90, ultimoPreco: 19.90, dataUltimoPreco: '2026-09-09' },
  { id: 'l_yopro_danone', nome: 'Iogurte Proteico YoPRO Danone 15g Proteína (250ml)', categoria: 'Laticínios e Frios', icone: 'iogurte', precoMedioDF: 8.90, ultimoPreco: 8.90, dataUltimoPreco: '2026-09-09' },
  { id: 'l_piracanjuba_whey', nome: 'Bebida Láctea Piracanjuba Whey 23g Proteína Baunilha/Morango (250ml)', categoria: 'Laticínios e Frios', icone: 'iogurte', precoMedioDF: 8.50, ultimoPreco: 8.50, dataUltimoPreco: '2026-09-09' },
  { id: 'l_iogurte_natural_nestle', nome: 'Iogurte Natural Integral sem Açúcar Nestlé Copo (170g)', categoria: 'Laticínios e Frios', icone: 'iogurte', precoMedioDF: 3.50, ultimoPreco: 3.50, dataUltimoPreco: '2026-09-09' },
  { id: 'l_toddynho_pack', nome: 'Bebida Láctea Chocolate Toddynho / Nescau Pronto (Pack c/ 4)', categoria: 'Laticínios e Frios', icone: 'achocolatado', precoMedioDF: 9.90, ultimoPreco: 9.90, dataUltimoPreco: '2026-09-09' },
  { id: 'l_creme_leite_fresco', nome: 'Creme de Leite Fresco Pasteurizado Garrafa (500ml)', categoria: 'Laticínios e Frios', icone: 'leite', precoMedioDF: 19.90, ultimoPreco: 19.90, dataUltimoPreco: '2026-09-09' },
  { id: 'l_peito_frango_defumado', nome: 'Peito de Frango Defumado Fatiado Seara Gourmet (kg)', categoria: 'Laticínios e Frios', icone: 'carne', precoMedioDF: 42.90, ultimoPreco: 42.90, dataUltimoPreco: '2026-09-09' },
  { id: 'l_lombo_canadense', nome: 'Lombo Suíno Canadense Defumado Fatiado (kg)', categoria: 'Laticínios e Frios', icone: 'carne', precoMedioDF: 36.90, ultimoPreco: 36.90, dataUltimoPreco: '2026-09-09' },
  { id: 'l_copa_fatiada', nome: 'Copa Suína Curada e Fatiada Especial Sadia (100g)', categoria: 'Laticínios e Frios', icone: 'carne', precoMedioDF: 14.90, ultimoPreco: 14.90, dataUltimoPreco: '2026-09-09' },

  // --- HIGIENE EXPANDIDO ---
  { id: 'hig_sab_granado', nome: 'Sabonete em Barra Glicerinado Tradicional Granado Bebê / Adulto (90g)', categoria: 'Higiene', icone: 'sabonete', precoMedioDF: 4.90, ultimoPreco: 4.90, dataUltimoPreco: '2026-09-09' },
  { id: 'hig_shampoo_elseve', nome: 'Xampu Elseve L\'Oréal Óleo Extraordinário Nutrição (400ml)', categoria: 'Higiene', icone: 'shampoo', precoMedioDF: 21.90, ultimoPreco: 21.90, dataUltimoPreco: '2026-09-09' },
  { id: 'hig_condic_elseve', nome: 'Condicionador Elseve L\'Oréal Óleo Extraordinário (400ml)', categoria: 'Higiene', icone: 'shampoo', precoMedioDF: 23.90, ultimoPreco: 23.90, dataUltimoPreco: '2026-09-09' },
  { id: 'hig_shampoo_seda', nome: 'Xampu Seda Ceramidas Brilho Intenso (325ml)', categoria: 'Higiene', icone: 'shampoo', precoMedioDF: 11.90, ultimoPreco: 11.90, dataUltimoPreco: '2026-09-09' },
  { id: 'hig_creme_colgate_total', nome: 'Creme Dental Colgate Total 12 Antibacteriano (90g)', categoria: 'Higiene', icone: 'dente', precoMedioDF: 6.90, ultimoPreco: 6.90, dataUltimoPreco: '2026-09-09' },
  { id: 'hig_creme_oralb', nome: 'Creme Dental Oral-B Pro-Gengiva / Pro-Saúde (90g)', categoria: 'Higiene', icone: 'dente', precoMedioDF: 7.90, ultimoPreco: 7.90, dataUltimoPreco: '2026-09-09' },
  { id: 'hig_listerine_coolmint', nome: 'Enxaguante Bucal Listerine Cool Mint Antisséptico (500ml)', categoria: 'Higiene', icone: 'dente', precoMedioDF: 22.90, ultimoPreco: 22.90, dataUltimoPreco: '2026-09-09' },
  { id: 'hig_fralda_pampers_g', nome: 'Fralda Descartável Pampers Confort Sec Mega G (Pacote c/ 60)', categoria: 'Higiene', icone: 'sabonete', precoMedioDF: 79.90, ultimoPreco: 79.90, dataUltimoPreco: '2026-09-09' },
  { id: 'hig_lenco_pampers', nome: 'Toalhinhas Umedecidas Pampers Fresh Clean (Pack c/ 48)', categoria: 'Higiene', icone: 'papel', precoMedioDF: 11.90, ultimoPreco: 11.90, dataUltimoPreco: '2026-09-09' },
  { id: 'hig_protetor_labial', nome: 'Protetor Labial Hidratante Nivea / Carmed Fini (10g)', categoria: 'Higiene', icone: 'sabonete', precoMedioDF: 16.90, ultimoPreco: 16.90, dataUltimoPreco: '2026-09-09' },
  { id: 'hig_lenco_kleenex', nome: 'Lenço de Papel Macio Caixa Kleenex (Caixa c/ 100)', categoria: 'Higiene', icone: 'papel', precoMedioDF: 8.90, ultimoPreco: 8.90, dataUltimoPreco: '2026-09-09' },

  // --- LIMPEZA EXPANDIDO ---
  { id: 'limp_omo_16kg', nome: 'Sabão em Pó OMO Lavagem Perfeita Sachê Econômico (1.6kg)', categoria: 'Limpeza', icone: 'sabao', precoMedioDF: 19.90, ultimoPreco: 19.90, dataUltimoPreco: '2026-09-09' },
  { id: 'limp_ariel_2l', nome: 'Sabão Líquido Ariel Concentrado Expert Frasco (2L)', categoria: 'Limpeza', icone: 'sabao', precoMedioDF: 34.90, ultimoPreco: 34.90, dataUltimoPreco: '2026-09-09' },
  { id: 'limp_sabao_coco_ruth', nome: 'Sabão em Barra de Coco Puro Ruth / Ypê (Pacote c/ 5 de 200g)', categoria: 'Limpeza', icone: 'sabao', precoMedioDF: 14.90, ultimoPreco: 14.90, dataUltimoPreco: '2026-09-09' },
  { id: 'limp_amaciante_ype_2l', nome: 'Amaciante Tradicional Ypê Carinho Frasco Azul (2L)', categoria: 'Limpeza', icone: 'amaciante', precoMedioDF: 9.90, ultimoPreco: 9.90, dataUltimoPreco: '2026-09-09' },
  { id: 'limp_vanish_gel_500', nome: 'Tira-Manchas Líquido em Gel Refil Vanish (500ml)', categoria: 'Limpeza', icone: 'sabao', precoMedioDF: 16.90, ultimoPreco: 16.90, dataUltimoPreco: '2026-09-09' },
  { id: 'limp_veja_flores_2l', nome: 'Desinfetante Veja Perfumado Flores e Lavanda (2L)', categoria: 'Limpeza', icone: 'desinfetante', precoMedioDF: 9.90, ultimoPreco: 9.90, dataUltimoPreco: '2026-09-09' },
  { id: 'limp_bak_ype_2l', nome: 'Desinfetante Bak Ypê Eucalipto / Pinho (2L)', categoria: 'Limpeza', icone: 'desinfetante', precoMedioDF: 8.50, ultimoPreco: 8.50, dataUltimoPreco: '2026-09-09' },
  { id: 'limp_deterg_clear_ype', nome: 'Detergente Ypê Clear Neutro sem Cheiro (500ml)', categoria: 'Limpeza', icone: 'detergente', precoMedioDF: 2.15, ultimoPreco: 2.15, dataUltimoPreco: '2026-09-09' },
  { id: 'limp_sapolio_cremoso', nome: 'Sapólio Radium Cremoso com Cloro Ativo (300ml)', categoria: 'Limpeza', icone: 'detergente', precoMedioDF: 6.90, ultimoPreco: 6.90, dataUltimoPreco: '2026-09-09' },
  { id: 'limp_limpa_inox_spray', nome: 'Limpador Limpa Inox e Alumínio Scotch-Brite Spray (200ml)', categoria: 'Limpeza', icone: 'detergente', precoMedioDF: 14.90, ultimoPreco: 14.90, dataUltimoPreco: '2026-09-09' },
  { id: 'limp_esponja_scotch_pack', nome: 'Esponja Multiuso Scotch-Brite Leve 4 Pague 3', categoria: 'Limpeza', icone: 'detergente', precoMedioDF: 5.90, ultimoPreco: 5.90, dataUltimoPreco: '2026-09-09' },
  { id: 'limp_esponja_magica', nome: 'Esponja Mágica Tira Manchas Paredes e Rejuntes (Pacote c/ 3)', categoria: 'Limpeza', icone: 'detergente', precoMedioDF: 8.90, ultimoPreco: 8.90, dataUltimoPreco: '2026-09-09' },
  { id: 'limp_refil_mop', nome: 'Refil para Mop Giratório de Microfibra Universal FlashLimp', categoria: 'Limpeza', icone: 'sanitaria', precoMedioDF: 14.90, ultimoPreco: 14.90, dataUltimoPreco: '2026-09-09' },

  // --- PADARIA E LANCHES EXPANDIDO ---
  { id: 'pad_pao_wickbold_100', nome: 'Pão de Forma 100% Integral Wickbold Grão Sabor (400g)', categoria: 'Padaria e Lanches', icone: 'pao', precoMedioDF: 10.90, ultimoPreco: 10.90, dataUltimoPreco: '2026-09-09' },
  { id: 'pad_pao_brioche_hamb', nome: 'Pão de Hambúrguer Brioche com Manteiga Pullman (Pacote c/ 4)', categoria: 'Padaria e Lanches', icone: 'pao', precoMedioDF: 9.90, ultimoPreco: 9.90, dataUltimoPreco: '2026-09-09' },
  { id: 'pad_biscoito_bono', nome: 'Biscoito Recheado Bono Chocolate Nestlé (126g)', categoria: 'Padaria e Lanches', icone: 'biscoito', precoMedioDF: 3.50, ultimoPreco: 3.50, dataUltimoPreco: '2026-09-09' },
  { id: 'pad_biscoito_trakinas', nome: 'Biscoito Recheado Trakinas Chocolate / Morango (126g)', categoria: 'Padaria e Lanches', icone: 'biscoito', precoMedioDF: 3.20, ultimoPreco: 3.20, dataUltimoPreco: '2026-09-09' },
  { id: 'pad_biscoito_maizena_marilan', nome: 'Biscoito Tradicional Maizena Marilan (Pacote 400g)', categoria: 'Padaria e Lanches', icone: 'biscoito', precoMedioDF: 5.50, ultimoPreco: 5.50, dataUltimoPreco: '2026-09-09' },
  { id: 'pad_rosquinha_mabel', nome: 'Rosquinhas Doces Sabor Coco Mabel (Pacote 600g)', categoria: 'Padaria e Lanches', icone: 'biscoito', precoMedioDF: 7.90, ultimoPreco: 7.90, dataUltimoPreco: '2026-09-09' },
  { id: 'pad_torrada_multigraos', nome: 'Torrada Bauducco Integral Multigrãos (Pacote 140g)', categoria: 'Padaria e Lanches', icone: 'biscoito', precoMedioDF: 4.80, ultimoPreco: 4.80, dataUltimoPreco: '2026-09-09' },
  { id: 'pad_bolinho_anamaria', nome: 'Bolinho Recheado Ana Maria Baunilha com Chocolate (70g)', categoria: 'Padaria e Lanches', icone: 'pao', precoMedioDF: 2.50, ultimoPreco: 2.50, dataUltimoPreco: '2026-09-09' },
  { id: 'pad_torcida_queijo', nome: 'Salgadinho Torcida Sabores Churrasco / Queijo (Pacote 70g)', categoria: 'Padaria e Lanches', icone: 'biscoito', precoMedioDF: 2.90, ultimoPreco: 2.90, dataUltimoPreco: '2026-09-09' },
  { id: 'pad_fandangos_presunto', nome: 'Salgadinho Fandangos Presunto Milho Assado Elma Chips (140g)', categoria: 'Padaria e Lanches', icone: 'biscoito', precoMedioDF: 7.50, ultimoPreco: 7.50, dataUltimoPreco: '2026-09-09' },
  { id: 'pad_lays_classica', nome: 'Batata Frita Clássica Lay\'s Sal Marinho (Pacote 80g)', categoria: 'Padaria e Lanches', icone: 'biscoito', precoMedioDF: 7.90, ultimoPreco: 7.90, dataUltimoPreco: '2026-09-09' },
  { id: 'pad_pringles_sour_cream', nome: 'Pringles Sour Cream and Onion Cebola e Salsa (114g)', categoria: 'Padaria e Lanches', icone: 'biscoito', precoMedioDF: 10.90, ultimoPreco: 10.90, dataUltimoPreco: '2026-09-09' },
  { id: 'pad_nozes_quartz', nome: 'Nozes Chilenas Quartz Sem Casca Metades (100g)', categoria: 'Padaria e Lanches', icone: 'farinha', precoMedioDF: 13.90, ultimoPreco: 13.90, dataUltimoPreco: '2026-09-09' },
  { id: 'pad_uva_passa_preta', nome: 'Uva Passa Preta sem Semente Selecionada (200g)', categoria: 'Padaria e Lanches', icone: 'fruta', precoMedioDF: 6.90, ultimoPreco: 6.90, dataUltimoPreco: '2026-09-09' },
  { id: 'pad_ameixa_seca', nome: 'Ameixa Seca sem Caroço Doce (200g)', categoria: 'Padaria e Lanches', icone: 'fruta', precoMedioDF: 8.90, ultimoPreco: 8.90, dataUltimoPreco: '2026-09-09' },
  { id: 'pad_damasco_turco', nome: 'Damasco Turco Seco Alaranjado (200g)', categoria: 'Padaria e Lanches', icone: 'fruta', precoMedioDF: 15.90, ultimoPreco: 15.90, dataUltimoPreco: '2026-09-09' },

  // --- BEBIDAS EXPANDIDO ---
  { id: 'beb_schweppes_citrus_lata', nome: 'Refrigerante Schweppes Citrus Lata (350ml)', categoria: 'Bebidas', icone: 'refrigerante', precoMedioDF: 3.90, ultimoPreco: 3.90, dataUltimoPreco: '2026-09-09' },
  { id: 'beb_coca_lata_350', nome: 'Refrigerante Coca-Cola Original Lata (350ml)', categoria: 'Bebidas', icone: 'refrigerante', precoMedioDF: 3.80, ultimoPreco: 3.80, dataUltimoPreco: '2026-09-09' },
  { id: 'beb_suco_prats_laranja', nome: 'Suco de Laranja Integral 100% Suco Prats Garrafa (900ml)', categoria: 'Bebidas', icone: 'suco', precoMedioDF: 9.90, ultimoPreco: 9.90, dataUltimoPreco: '2026-09-09' },
  { id: 'beb_suco_natural_one_uva', nome: 'Suco 100% Integral Uva / Maçã Natural One Pet (900ml)', categoria: 'Bebidas', icone: 'suco', precoMedioDF: 8.90, ultimoPreco: 8.90, dataUltimoPreco: '2026-09-09' },
  { id: 'beb_sococo_1l', nome: 'Água de Coco Sococo Integral Garrafa / Caixinha (1L)', categoria: 'Bebidas', icone: 'suco', precoMedioDF: 8.90, ultimoPreco: 8.90, dataUltimoPreco: '2026-09-09' },
  { id: 'beb_brahma_chopp_lata', nome: 'Cerveja Chopp Brahma Puro Malte Lata (350ml)', categoria: 'Bebidas', icone: 'cerveja', precoMedioDF: 3.69, ultimoPreco: 3.69, dataUltimoPreco: '2026-09-09' },
  { id: 'beb_eisenbahn_pilsen_ln', nome: 'Cerveja Eisenbahn Pilsen Puro Malte Long Neck (355ml)', categoria: 'Bebidas', icone: 'cerveja', precoMedioDF: 5.90, ultimoPreco: 5.90, dataUltimoPreco: '2026-09-09' },
  { id: 'beb_blue_moon', nome: 'Cerveja Blue Moon Belgian White Trigo Garrafa (355ml)', categoria: 'Bebidas', icone: 'cerveja', precoMedioDF: 11.90, ultimoPreco: 11.90, dataUltimoPreco: '2026-09-09' },
  { id: 'beb_dv_catena_malbec', nome: 'Vinho Argentino DV Catena Cabernet Malbec Tinto (750ml)', categoria: 'Bebidas', icone: 'vinho', precoMedioDF: 149.00, ultimoPreco: 149.00, dataUltimoPreco: '2026-09-09' },
  { id: 'beb_casal_garcia', nome: 'Vinho Verde Português Casal Garcia Garrafa (750ml)', categoria: 'Bebidas', icone: 'vinho', precoMedioDF: 49.90, ultimoPreco: 49.90, dataUltimoPreco: '2026-09-09' },
  { id: 'beb_gin_bombay', nome: 'Gin Bombay Sapphire London Dry Importado (750ml)', categoria: 'Bebidas', icone: 'vinho', precoMedioDF: 119.00, ultimoPreco: 119.00, dataUltimoPreco: '2026-09-09' },
  { id: 'beb_baileys_licor', nome: 'Licor Creme Irlandês Baileys Original Garrafa (750ml)', categoria: 'Bebidas', icone: 'vinho', precoMedioDF: 89.90, ultimoPreco: 89.90, dataUltimoPreco: '2026-09-09' },

  // --- DIVERSOS, PET E CHURRASCO EXPANDIDO ---
  { id: 'pet_golden_special_15kg', nome: 'Ração Seca para Cães Adultos Frango e Carne Golden Special (15kg)', categoria: 'Diversos', icone: 'pet', precoMedioDF: 149.90, ultimoPreco: 149.90, dataUltimoPreco: '2026-09-09' },
  { id: 'pet_premier_pequenas', nome: 'Ração Super Premium para Cães Premier Raças Pequenas (2.5kg)', categoria: 'Diversos', icone: 'pet', precoMedioDF: 74.90, ultimoPreco: 74.90, dataUltimoPreco: '2026-09-09' },
  { id: 'pet_churu_gatos', nome: 'Petisco Líquido Churu Sabor Frango para Gatos (Pack c/ 4 tubos)', categoria: 'Diversos', icone: 'pet', precoMedioDF: 17.90, ultimoPreco: 17.90, dataUltimoPreco: '2026-09-09' },
  { id: 'pet_areia_silica', nome: 'Areia Sanitária Sílica Gel Cristais Absorventes Gatos (1.6kg)', categoria: 'Diversos', icone: 'pet', precoMedioDF: 34.90, ultimoPreco: 34.90, dataUltimoPreco: '2026-09-09' },
  { id: 'baz_carvao_5kg', nome: 'Carvão Vegetal de Eucalipto 100% Reflorestamento Saco (5kg)', categoria: 'Diversos', icone: 'utilidades', precoMedioDF: 24.90, ultimoPreco: 24.90, dataUltimoPreco: '2026-09-09' },
  { id: 'baz_sal_churrasco_cantagallo', nome: 'Sal Grosso Cantagallo com Chimichurri para Churrasco (500g)', categoria: 'Básicos e Grãos', icone: 'sal', precoMedioDF: 11.90, ultimoPreco: 11.90, dataUltimoPreco: '2026-09-09' },
  { id: 'baz_saco_freezer_3kg', nome: 'Sacos Plásticos para Freezer e Micro-ondas 3kg (Rolo c/ 50)', categoria: 'Diversos', icone: 'utilidades', precoMedioDF: 8.90, ultimoPreco: 8.90, dataUltimoPreco: '2026-09-09' },
  { id: 'baz_filme_pvc_cortador', nome: 'Filme PVC com Trilho Cortador Deslizante Wyda (30m)', categoria: 'Diversos', icone: 'utilidades', precoMedioDF: 8.90, ultimoPreco: 8.90, dataUltimoPreco: '2026-09-09' },
  { id: 'baz_fita_crepe_congelamento', nome: 'Fita Crepe Multiuso para Congelamento e Marcação (18mm x 50m)', categoria: 'Diversos', icone: 'utilidades', precoMedioDF: 6.90, ultimoPreco: 6.90, dataUltimoPreco: '2026-09-09' }
];

// Estado da Aplicação
const ehDispositivoMobile = (typeof window !== 'undefined' && (window.innerWidth <= 820 || /Android|iPhone|iPad|iPod/i.test(navigator.userAgent || '')));

let AppState = {
  abaAtiva: (typeof localStorage !== 'undefined' && localStorage.getItem('app_aba_ativa')) || 'lista', // 'lista', 'despensa', 'historico'
  filtroCategoria: 'todas',
  cotacaoAtiva: true, // true = cotado com preços e atacadistas visíveis, false = preços e atacadistas ocultos
  modoNoMercado: ehDispositivoMobile ? true : false, // No celular, por padrão mercados vêm ocultados
  modoResumido: true, // true = exibe nomes simplificados e deduplica variedades (padrão ativado)
  modoCotacao: 'alfabetico', // Padrão Alfabético A-Z em todo o app
  exibirCifrao: false, // Padrão SEM R$ conforme solicitado (pode ser ativado em Opções)
  exibirMarcaCard: (typeof localStorage !== 'undefined' && localStorage.getItem('cfg_exibir_marca_card') !== null) ? localStorage.getItem('cfg_exibir_marca_card') === 'true' : true,
  exibirFavoritoCard: (typeof localStorage !== 'undefined' && localStorage.getItem('cfg_exibir_favorito_card') !== null) ? localStorage.getItem('cfg_exibir_favorito_card') === 'true' : true,
  exibirCompradorCard: (typeof localStorage !== 'undefined' && localStorage.getItem('cfg_exibir_comprador_card') !== null) ? localStorage.getItem('cfg_exibir_comprador_card') === 'true' : true,
  fundoCompraRapidaClaro: (typeof localStorage !== 'undefined' && localStorage.getItem('cfg_fundo_cr_claro') !== null) ? localStorage.getItem('cfg_fundo_cr_claro') === 'true' : true,
  mercadoReferencia: 'atacadao',
  ordenacaoMercados: 'original', // 'original', 'alfabetico_az', 'alfabetico_za', 'preco'
  usuarioAtivo: (typeof localStorage !== 'undefined' && localStorage.getItem('usuario_nome_ativo')) || 'Irandy',
  usuarioIcone: (typeof localStorage !== 'undefined' && localStorage.getItem('usuario_icone_ativo')) || '👨',
  usuarios: [
    { id: 'usr_irandy', nome: 'Irandy', icone: '👨', papel: 'Marido / No Mercado' },
    { id: 'usr_sioneide', nome: 'Sioneide', icone: '👩', papel: 'Patroa / Pedidos' }
  ],
  ultimoEvento: null,
  itensExcluidos: [],
  meuPreset: null,
  listasSalvasNuvem: [],
  presetsEditadosNuvem: {},
  catalogo: [...CATALOGO_PADRAO_EXPANDIDO],

  // Itens atualmente marcados para a compra (sincronizados com os selecionados em Montar Lista)
  listaAtiva: [],

  // Histórico de compras finalizadas com dados para comparação e cálculo de duração
  historico: [
    {
      id: 'h_4',
      data: '2026-09-25T16:45:00Z',
      mercado: 'Dia a Dia',
      total: 192.10,
      itensQtd: 6,
      itens: [
        { nome: 'Arroz 5kg', categoria: 'Básicos e Grãos', qtde: 2, preco: 29.50, subtotal: 59.00 },
        { nome: 'Feijão Carioca', categoria: 'Básicos e Grãos', qtde: 2, preco: 8.20, subtotal: 16.40 },
        { nome: 'Óleo de Soja', categoria: 'Básicos e Grãos', qtde: 4, preco: 6.40, subtotal: 25.60 },
        { nome: 'Café Torrado', categoria: 'Básicos e Grãos', qtde: 2, preco: 19.90, subtotal: 39.80 },
        { nome: 'Amaciante Concentrado', categoria: 'Limpeza', qtde: 1, preco: 17.50, subtotal: 17.50 },
        { nome: 'Sabão em Pó', categoria: 'Limpeza', qtde: 1, preco: 33.80, subtotal: 33.80 }
      ]
    },
    {
      id: 'h_3',
      data: '2026-09-10T11:15:00Z',
      mercado: 'Assaí Atacadista',
      total: 176.40,
      itensQtd: 6,
      itens: [
        { nome: 'Arroz 5kg', categoria: 'Básicos e Grãos', qtde: 2, preco: 27.50, subtotal: 55.00 },
        { nome: 'Feijão Carioca', categoria: 'Básicos e Grãos', qtde: 2, preco: 7.50, subtotal: 15.00 },
        { nome: 'Óleo de Soja', categoria: 'Básicos e Grãos', qtde: 4, preco: 5.80, subtotal: 23.20 },
        { nome: 'Café Torrado', categoria: 'Básicos e Grãos', qtde: 2, preco: 18.50, subtotal: 37.00 },
        { nome: 'Amaciante Concentrado', categoria: 'Limpeza', qtde: 1, preco: 16.20, subtotal: 16.20 },
        { nome: 'Sabão em Pó', categoria: 'Limpeza', qtde: 1, preco: 30.00, subtotal: 30.00 }
      ]
    },
    {
      id: 'h_2',
      data: '2026-08-20T14:30:00Z',
      mercado: 'Supermercado Central',
      total: 184.20,
      itensQtd: 6,
      itens: [
        { nome: 'Arroz 5kg', categoria: 'Básicos e Grãos', qtde: 2, preco: 28.90, subtotal: 57.80 },
        { nome: 'Feijão Carioca', categoria: 'Básicos e Grãos', qtde: 2, preco: 7.80, subtotal: 15.60 },
        { nome: 'Óleo de Soja', categoria: 'Básicos e Grãos', qtde: 4, preco: 6.20, subtotal: 24.80 },
        { nome: 'Café Torrado', categoria: 'Básicos e Grãos', qtde: 2, preco: 18.90, subtotal: 37.80 },
        { nome: 'Amaciante Concentrado', categoria: 'Limpeza', qtde: 1, preco: 16.90, subtotal: 16.90 },
        { nome: 'Sabão em Pó', categoria: 'Limpeza', qtde: 1, preco: 31.30, subtotal: 31.30 }
      ]
    },
    {
      id: 'h_1',
      data: '2026-08-01T10:00:00Z',
      mercado: 'Atacadão',
      total: 168.50,
      itensQtd: 6,
      itens: [
        { nome: 'Arroz 5kg', categoria: 'Básicos e Grãos', qtde: 2, preco: 26.50, subtotal: 53.00 },
        { nome: 'Feijão Carioca', categoria: 'Básicos e Grãos', qtde: 2, preco: 7.90, subtotal: 15.80 },
        { nome: 'Óleo de Soja', categoria: 'Básicos e Grãos', qtde: 4, preco: 5.90, subtotal: 23.60 },
        { nome: 'Café Torrado', categoria: 'Básicos e Grãos', qtde: 2, preco: 17.50, subtotal: 35.00 },
        { nome: 'Amaciante Concentrado', categoria: 'Limpeza', qtde: 1, preco: 15.90, subtotal: 15.90 },
        { nome: 'Sabão em Pó', categoria: 'Limpeza', qtde: 1, preco: 25.20, subtotal: 25.20 }
      ]
    }
  ]
};

// Sincroniza a Lista de Compra e a Compra Rápida de forma 100% independente (sem misturar uma coisa com a outra)
function sincronizarListaAtivaComCatalogo() {
  // 1. Garante limpeza independente: itens fora da Lista Normal limpam só a Lista Normal; itens fora da Compra Rápida limpam só a Compra Rápida
  AppState.catalogo.forEach(prod => {
    if (!prod.selecionado) {
      prod.comprado = false;
      prod._compradoExplicitoListaNormal = false;
      prod.compradoPor = null;
      prod.compradoPorIcone = null;
      prod.compradoEm = null;
      prod.precoRegistradoMercado = 0;
    } else if (prod.compraRapida && !prod._compradoExplicitoListaNormal) {
      // Se o produto está na Compra Rápida e também na Lista Normal ainda não comprada, garante que não fique marcado como comprado na Lista Normal
      prod.comprado = false;
      prod.compradoPor = null;
      prod.compradoPorIcone = null;
      prod.compradoEm = null;
    }
    if (!prod.compraRapida) {
      prod.compradoCR = false;
      prod.compradoPorCR = null;
      prod.compradoPorIconeCR = null;
      prod.compradoEmCR = null;
      prod.precoRegistradoCR = 0;
    }
  });

  // 2. Coleta itens da Compra Rápida (independente de prod.selecionado)
  const selecionadosCRUnicos = [];
  const mapaCRPorNome = new Map();
  const idsCRVistos = new Set();

  AppState.catalogo.forEach(prod => {
    if (!prod || !prod.compraRapida) return;
    const idStr = String(prod.id);
    const chaveNome = (prod.nome || '')
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/\s+/g, ' ')
      .trim();

    if (idsCRVistos.has(idStr)) return;

    if (chaveNome && mapaCRPorNome.has(chaveNome)) {
      const existente = mapaCRPorNome.get(chaveNome);
      if ((Number(prod.adicionadoEmCR) || 0) > (Number(existente.adicionadoEmCR) || 0)) {
        existente.adicionadoEmCR = prod.adicionadoEmCR;
        existente.adicionadoPorCR = prod.adicionadoPorCR || existente.adicionadoPorCR;
        existente.qtdeCR = prod.qtdeCR || existente.qtdeCR || 1;
        if (!prod.compradoCR) existente.compradoCR = false;
      }
      prod.compraRapida = false;
      return;
    }

    idsCRVistos.add(idStr);
    if (chaveNome) mapaCRPorNome.set(chaveNome, prod);
    selecionadosCRUnicos.push(prod);
  });

  // 3. Coleta itens da Lista de Compras Normal (independente de prod.compraRapida)
  const selecionadosListaUnicos = [];
  const mapaListaPorNome = new Map();
  const idsListaVistos = new Set();

  AppState.catalogo.forEach(prod => {
    if (!prod || !prod.selecionado) return;
    const idStr = String(prod.id);
    const chaveNome = (prod.nome || '')
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/\s+/g, ' ')
      .trim();

    if (idsListaVistos.has(idStr)) return;

    if (chaveNome && mapaListaPorNome.has(chaveNome)) {
      const existente = mapaListaPorNome.get(chaveNome);
      existente.novoPedidoCasa = !!(existente.novoPedidoCasa || prod.novoPedidoCasa);
      if ((Number(prod.adicionadoEm) || 0) > (Number(existente.adicionadoEm) || 0)) {
        existente.adicionadoEm = prod.adicionadoEm;
        existente.adicionadoPor = prod.adicionadoPor || existente.adicionadoPor;
        existente.qtde = prod.qtde || existente.qtde || 1;
        if (!prod.comprado) existente.comprado = false;
      }
      prod.selecionado = false;
      return;
    }

    idsListaVistos.add(idStr);
    if (chaveNome) mapaListaPorNome.set(chaveNome, prod);
    selecionadosListaUnicos.push(prod);
  });

  const montarItemCR = (prod) => {
    const padrao = CATALOGO_PADRAO_EXPANDIDO.find(p => p.id === prod.id || p.nome.toLowerCase().trim() === prod.nome.toLowerCase().trim());
    const precoReferenciaDF = (padrao && padrao.precoMedioDF) || prod.precoMedioDF || prod.preco || 0;

    let precoRegistrado = 0;
    if (ehDispositivoMobile) {
      precoRegistrado = (prod.precoRegistradoCR && Number(prod.precoRegistradoCR) > 0)
        ? Number(prod.precoRegistradoCR)
        : 0;
    } else {
      precoRegistrado = (prod.precoRegistradoCR && Number(prod.precoRegistradoCR) > 0)
        ? Number(prod.precoRegistradoCR)
        : (Number(prod.preco) || 0);
    }

    return {
      id: `cr_item_${prod.id}`,
      catalogoId: prod.id,
      nome: prod.nome,
      categoria: prod.categoria || deduzirCategoria(prod.nome),
      icone: prod.icone || detectarChaveIcone(prod.nome),
      marca: prod.marca || null,
      qtde: prod.qtdeCR || 1,
      precoReferencia: precoReferenciaDF,
      preco: precoRegistrado,
      precoRegistradoMercado: precoRegistrado,
      ultimoPreco: prod.ultimoPreco || precoReferenciaDF,
      dataUltimoPreco: prod.dataUltimoPreco || new Date().toISOString().slice(0, 10),
      comprado: !!prod.compradoCR,
      compradoPor: prod.compradoPorCR || null,
      compradoPorIcone: prod.compradoPorIconeCR || null,
      compradoEm: prod.compradoEmCR || null,
      adicionadoPor: prod.adicionadoPorCR || prod.adicionadoPor || 'Casa',
      adicionadoEm: prod.adicionadoEmCR || prod.adicionadoEm || null,
      novoPedidoCasa: false,
      compraRapida: true,
      origemPreco: prod.origemPreco || null
    };
  };

  const montarItemListaNormal = (prod) => {
    const padrao = CATALOGO_PADRAO_EXPANDIDO.find(p => p.id === prod.id || p.nome.toLowerCase().trim() === prod.nome.toLowerCase().trim());
    const precoReferenciaDF = (padrao && padrao.precoMedioDF) || prod.precoMedioDF || prod.preco || 0;

    let precoRegistrado = 0;
    if (ehDispositivoMobile) {
      precoRegistrado = (prod.precoRegistradoMercado && Number(prod.precoRegistradoMercado) > 0) 
        ? Number(prod.precoRegistradoMercado) 
        : 0;
    } else {
      precoRegistrado = (prod.precoRegistradoMercado && Number(prod.precoRegistradoMercado) > 0) 
        ? Number(prod.precoRegistradoMercado) 
        : (Number(prod.preco) || 0);
    }

    return {
      id: prod.id,
      catalogoId: prod.id,
      nome: prod.nome,
      categoria: prod.categoria || deduzirCategoria(prod.nome),
      icone: prod.icone || detectarChaveIcone(prod.nome),
      marca: prod.marca || null,
      qtde: prod.qtde || 1,
      precoReferencia: precoReferenciaDF,
      preco: precoRegistrado,
      precoRegistradoMercado: precoRegistrado,
      ultimoPreco: prod.ultimoPreco || precoReferenciaDF,
      dataUltimoPreco: prod.dataUltimoPreco || new Date().toISOString().slice(0, 10),
      comprado: !!prod.comprado,
      _compradoExplicitoListaNormal: !!prod._compradoExplicitoListaNormal,
      compradoPor: prod.compradoPor || null,
      compradoPorIcone: prod.compradoPorIcone || null,
      compradoEm: prod.compradoEm || null,
      adicionadoPor: prod.adicionadoPor || null,
      adicionadoEm: prod.adicionadoEm || null,
      novoPedidoCasa: !!prod.novoPedidoCasa,
      compraRapida: false,
      origemPreco: prod.origemPreco || null
    };
  };

  AppState.listaAtiva = [
    ...selecionadosCRUnicos.map(montarItemCR),
    ...selecionadosListaUnicos.map(montarItemListaNormal)
  ];

  if (typeof atualizarBadgeCompraRapida === 'function') {
    atualizarBadgeCompraRapida();
  }
}

// Inicialização da Aplicação
document.addEventListener('DOMContentLoaded', () => {
  inicializarTema();
  atualizarVisualFundoCompraRapida();
  carregarLocalmente();
  sanearTodaListaHortifruti();
  verificarAutenticacaoAcesso();
  atualizarBadgeUsuarioHeader();
  atualizarUIModoNoMercado();
  atualizarUIModoResumido();
  configurarNavegacao();
  configurarReconhecimentoVoz();
  inicializarNuvem();
  carregarCotacoesRaspadas();
  configurarBuscaGlobal();
  alternarAbaApp(AppState.abaAtiva, false);
  atualizarVisualBotaoOrdemAlfabetica();
  atualizarCardResumo();
  atualizarContadorSidebarMontar();
  inicializarEscalaFonteMontar();
  inicializarSwipeDeleteMobile();
  inicializarLongPressFavoritoDespensa();
  inicializarLongPressComprar();
  atualizarAlturaPainelCongeladoCSS();
  window.addEventListener('resize', atualizarAlturaPainelCongeladoCSS);
  window.addEventListener('orientationchange', atualizarAlturaPainelCongeladoCSS);
});

// Carregamento de dados locais
function carregarLocalmente() {
  carregarUsuariosCadastrados();
  const abaSalva = (typeof localStorage !== 'undefined' && localStorage.getItem('app_aba_ativa'));
  if (abaSalva && ['lista', 'despensa', 'historico', 'mercados'].includes(abaSalva)) {
    AppState.abaAtiva = abaSalva;
  }
  const dadosSalvos = localStorage.getItem('app_compras_irandy_v2');
  if (dadosSalvos) {
    try {
      const parsed = JSON.parse(dadosSalvos);
      if (!abaSalva && parsed.abaAtiva && ['lista', 'despensa', 'historico', 'mercados'].includes(parsed.abaAtiva)) {
        AppState.abaAtiva = parsed.abaAtiva;
      }
      if (parsed.itensExcluidos) AppState.itensExcluidos = parsed.itensExcluidos;
      if (parsed.cotacaoAtiva !== undefined) AppState.cotacaoAtiva = parsed.cotacaoAtiva;
      if (parsed.modoNoMercado !== undefined) {
        if (ehDispositivoMobile && localStorage.getItem('usuario_interagiu_modo_mercado') !== 'true') {
          AppState.modoNoMercado = true;
        } else {
          AppState.modoNoMercado = parsed.modoNoMercado;
        }
      } else if (ehDispositivoMobile) {
        AppState.modoNoMercado = true;
      }
      if (parsed.modoResumido !== undefined) AppState.modoResumido = parsed.modoResumido;
      if (parsed.exibirCifrao !== undefined) AppState.exibirCifrao = parsed.exibirCifrao;
      if (parsed.exibirMarcaCard !== undefined) AppState.exibirMarcaCard = parsed.exibirMarcaCard;
      if (parsed.exibirFavoritoCard !== undefined) AppState.exibirFavoritoCard = parsed.exibirFavoritoCard;
      if (parsed.exibirCompradorCard !== undefined) AppState.exibirCompradorCard = parsed.exibirCompradorCard;
      if (parsed.fundoCompraRapidaClaro !== undefined) AppState.fundoCompraRapidaClaro = parsed.fundoCompraRapidaClaro;
      atualizarVisualFundoCompraRapida();
      if (parsed.mercadoReferencia && parsed.mercadoReferencia !== 'todos') {
        AppState.mercadoReferencia = parsed.mercadoReferencia;
      } else {
        AppState.mercadoReferencia = 'nenhum';
      }
      if (parsed.modoCotacao) {
        AppState.modoCotacao = parsed.modoCotacao;
      } else {
        AppState.modoCotacao = 'alfabetico';
      }
      if (parsed.ordenacaoMercados) AppState.ordenacaoMercados = parsed.ordenacaoMercados;
      
      const excluidos = new Set((AppState.itensExcluidos || []).map(n => n.toLowerCase().trim()));
      
      if (parsed.catalogo && parsed.catalogo.length > 0) {
        const catalogoSalvo = parsed.catalogo.filter(c => !excluidos.has((c.nome || '').toLowerCase().trim()));
        
        // Mapa mestre imutável do catálogo padrão do DF
        const mapaPadrao = new Map();
        CATALOGO_PADRAO_EXPANDIDO.forEach(p => {
          mapaPadrao.set(p.id, p);
          mapaPadrao.set(p.nome.toLowerCase().trim(), p);
        });

        // Restaura precoMedioDF e dados autênticos para os itens padrão (elimina dados corrompidos por cotar antigo)
        catalogoSalvo.forEach(c => {
          const padrao = mapaPadrao.get(c.id) || mapaPadrao.get(c.nome.toLowerCase().trim());
          if (padrao) {
            c.precoMedioDF = padrao.precoMedioDF;
            c.ultimoPreco = padrao.ultimoPreco;
            c.icone = padrao.icone || c.icone;
            c.categoria = padrao.categoria || c.categoria;
            // Se o preço salvo sofreu corrosão por cliques anteriores em Cotar, recupera o valor real oficial
            if (!c.preco || c.preco < (padrao.precoMedioDF * 0.7)) {
              c.preco = padrao.precoMedioDF;
            }
          }
        });

        const nomesSalvos = new Set(catalogoSalvo.map(c => c.nome.toLowerCase().trim()));
        CATALOGO_PADRAO_EXPANDIDO.forEach(itemPadrao => {
          const nomeNorm = itemPadrao.nome.toLowerCase().trim();
          if (!nomesSalvos.has(nomeNorm) && !excluidos.has(nomeNorm)) {
            catalogoSalvo.push({ ...itemPadrao });
          }
        });
        AppState.catalogo = catalogoSalvo;
      } else {
        AppState.catalogo = CATALOGO_PADRAO_EXPANDIDO.filter(it => !excluidos.has(it.nome.toLowerCase().trim())).map(it => ({ ...it }));
      }

      // Sincroniza quem está na Lista de Compras (selecionado) e quem está na Compra Rápida (compraRapida) de forma separada
      if (parsed.listaAtiva && Array.isArray(parsed.listaAtiva)) {
        const itensListaNormalSalva = parsed.listaAtiva.filter(it => !it.compraRapida);
        const itensCRSalva = parsed.listaAtiva.filter(it => !!it.compraRapida);

        const nomesNaListaNormal = new Set(itensListaNormalSalva.map(it => (it.nome || '').toLowerCase().trim()));
        const idsNaListaNormal = new Set(itensListaNormalSalva.map(it => String(it.catalogoId || it.id)));

        const nomesNaCR = new Set(itensCRSalva.map(it => (it.nome || '').toLowerCase().trim()));
        const idsNaCR = new Set(itensCRSalva.map(it => String(it.catalogoId || String(it.id).replace(/^cr_item_/, ''))));

        const todosNormaisComprados = itensListaNormalSalva.length > 0 && itensListaNormalSalva.every(it => !!it.comprado);

        AppState.catalogo.forEach(c => {
          const nomeNormC = (c.nome || '').toLowerCase().trim();
          const idStrC = String(c.id);

          const estaNaListaNormal = nomesNaListaNormal.has(nomeNormC) || idsNaListaNormal.has(idStrC);
          const estaNaCR = nomesNaCR.has(nomeNormC) || idsNaCR.has(idStrC);

          // Se em versões anteriores o item estava marcado como compraRapida e tinha selecionado=true apenas por mistura, corrige:
          c.selecionado = estaNaListaNormal;
          c.compraRapida = estaNaCR || !!c.compraRapida;

          const itemNormalSalvo = itensListaNormalSalva.find(it =>
            (it.nome || '').toLowerCase().trim() === nomeNormC ||
            String(it.catalogoId || it.id) === idStrC
          );
          const itemCRSalvo = itensCRSalva.find(it =>
            (it.nome || '').toLowerCase().trim() === nomeNormC ||
            String(it.catalogoId || String(it.id).replace(/^cr_item_/, '')) === idStrC
          );

          if (itemNormalSalvo) {
            c.qtde = itemNormalSalvo.qtde || 1;
            // Se o item também estava na Compra Rápida (ou sem flag explícita) e a lista normal ainda não foi comprada, garante que não fique concluído por contaminação
            const compradoNormal = (estaNaCR && !itemNormalSalvo._compradoExplicitoListaNormal && !todosNormaisComprados)
              ? false
              : !!itemNormalSalvo.comprado;
            c.comprado = compradoNormal;
            c._compradoExplicitoListaNormal = compradoNormal ? !!itemNormalSalvo._compradoExplicitoListaNormal : false;
            if (!compradoNormal) {
              c.compradoPor = null;
              c.compradoPorIcone = null;
              c.compradoEm = null;
            } else {
              c.compradoPor = itemNormalSalvo.compradoPor || c.compradoPor || null;
              c.compradoPorIcone = itemNormalSalvo.compradoPorIcone || c.compradoPorIcone || null;
              c.compradoEm = itemNormalSalvo.compradoEm || c.compradoEm || null;
            }
            c.marca = itemNormalSalvo.marca || c.marca || null;
            c.novoPedidoCasa = !!(itemNormalSalvo.novoPedidoCasa || c.novoPedidoCasa);
            c.adicionadoPor = itemNormalSalvo.adicionadoPor || c.adicionadoPor || null;
            if (c.precoMedioDF && itemNormalSalvo.preco < (c.precoMedioDF * 0.7)) {
              c.preco = c.precoMedioDF;
            } else {
              c.preco = itemNormalSalvo.preco || c.precoMedioDF;
            }
            c.origemPreco = itemNormalSalvo.origemPreco || null;
          }

          if (itemCRSalvo) {
            c.compraRapida = true;
            c.qtdeCR = itemCRSalvo.qtde || c.qtdeCR || 1;
            c.compradoCR = !!(itemCRSalvo.comprado || c.compradoCR);
            c.compradoPorCR = itemCRSalvo.compradoPor || c.compradoPorCR || null;
            c.compradoPorIconeCR = itemCRSalvo.compradoPorIcone || c.compradoPorIconeCR || null;
            c.compradoEmCR = itemCRSalvo.compradoEm || c.compradoEmCR || null;
            c.adicionadoPorCR = itemCRSalvo.adicionadoPor || c.adicionadoPorCR || 'Casa';
            c.adicionadoEmCR = itemCRSalvo.adicionadoEm || c.adicionadoEmCR || null;
          }
        });

        // Garante que qualquer item customizado da lista que não estava no catálogo seja adicionado na seção correta
        parsed.listaAtiva.forEach(itemSalvo => {
          const idLimpo = String(itemSalvo.catalogoId || String(itemSalvo.id || '').replace(/^cr_item_/, ''));
          const jaExiste = AppState.catalogo.find(c => 
            c.nome.toLowerCase().trim() === (itemSalvo.nome || '').toLowerCase().trim() ||
            String(c.id) === idLimpo
          );
          if (!jaExiste && !excluidos.has((itemSalvo.nome || '').toLowerCase().trim())) {
            const ehCR = !!itemSalvo.compraRapida;
            AppState.catalogo.unshift({
              id: idLimpo || ('c_custom_' + Date.now()),
              nome: itemSalvo.nome,
              categoria: itemSalvo.categoria || deduzirCategoria(itemSalvo.nome),
              icone: itemSalvo.icone || detectarChaveIcone(itemSalvo.nome),
              precoMedioDF: itemSalvo.preco || 0,
              preco: itemSalvo.preco || 0,
              ultimoPreco: itemSalvo.ultimoPreco || itemSalvo.preco || 0,
              dataUltimoPreco: itemSalvo.dataUltimoPreco || new Date().toISOString().slice(0, 10),
              selecionado: !ehCR,
              qtde: !ehCR ? (itemSalvo.qtde || 1) : 1,
              comprado: !ehCR ? !!itemSalvo.comprado : false,
              compraRapida: ehCR,
              qtdeCR: ehCR ? (itemSalvo.qtde || 1) : 1,
              compradoCR: ehCR ? !!itemSalvo.comprado : false,
              adicionadoPorCR: ehCR ? (itemSalvo.adicionadoPor || 'Casa') : null,
              adicionadoEmCR: ehCR ? (itemSalvo.adicionadoEm || Date.now()) : null,
              novoPedidoCasa: !ehCR ? !!itemSalvo.novoPedidoCasa : false,
              adicionadoPor: !ehCR ? (itemSalvo.adicionadoPor || null) : null
            });
          }
        });
      }

      // Garante que todos os valores de gôndola/mercado venham zerados por padrão
      if (AppState.catalogo) {
        AppState.catalogo.forEach(p => {
          if (!p.precoRegistradoMercado) {
            p.precoRegistradoMercado = 0;
            p.preco = 0;
          }
          if (!p.precoRegistradoCR) {
            p.precoRegistradoCR = 0;
          }
        });
      }

      // Sincroniza a Lista de Compra
      sincronizarListaAtivaComCatalogo();

      if (parsed.historico && Array.isArray(parsed.historico)) {
        AppState.historico = parsed.historico;
        if (typeof deduplicarHistoricoCompraRapida === 'function') {
          deduplicarHistoricoCompraRapida();
        }
      }
      if (parsed.meuPreset) {
        AppState.meuPreset = parsed.meuPreset;
        localStorage.setItem('meu_preset_usuario_v1', JSON.stringify(parsed.meuPreset));
      }
      if (Array.isArray(parsed.listasSalvasNuvem)) {
        AppState.listasSalvasNuvem = parsed.listasSalvasNuvem;
        localStorage.setItem('listas_salvas_nuvem_v1', JSON.stringify(parsed.listasSalvasNuvem));
      }
      if (parsed.presetsEditadosNuvem && typeof parsed.presetsEditadosNuvem === 'object') {
        AppState.presetsEditadosNuvem = parsed.presetsEditadosNuvem;
        localStorage.setItem('presets_editados_nuvem_v1', JSON.stringify(parsed.presetsEditadosNuvem));
      }
    } catch (e) {
      console.error("Erro ao carregar dados locais:", e);
    }
  } else {
    AppState.catalogo = [...CATALOGO_PADRAO_EXPANDIDO];
    sincronizarListaAtivaComCatalogo();
  }

  // Fallback para presets salvos anteriormente no localStorage individual
  if (!AppState.meuPreset) {
    try {
      const mpSalvo = localStorage.getItem('meu_preset_usuario_v1');
      if (mpSalvo) AppState.meuPreset = JSON.parse(mpSalvo);
    } catch (e) {}
  }
  if (!Array.isArray(AppState.listasSalvasNuvem) || AppState.listasSalvasNuvem.length === 0) {
    try {
      const lsSalvo = localStorage.getItem('listas_salvas_nuvem_v1');
      if (lsSalvo) AppState.listasSalvasNuvem = JSON.parse(lsSalvo) || [];
    } catch (e) {}
  }
  if (!AppState.presetsEditadosNuvem || Object.keys(AppState.presetsEditadosNuvem).length === 0) {
    try {
      const peSalvo = localStorage.getItem('presets_editados_nuvem_v1');
      if (peSalvo) AppState.presetsEditadosNuvem = JSON.parse(peSalvo) || {};
    } catch (e) {}
  }
}

// Saneamento automático para desvincular marcas incorretas de laticínios em hortaliças (ex: Couve Manteiga)
function sanearItemHortifrutiSeCorrompido(item) {
  if (!item || !item.nome) return;
  const nomeNorm = item.nome.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  const isHorti = item.categoria === 'Hortifrúti' || item.icone === 'folhas' || nomeNorm.includes('couve') || nomeNorm.includes('alface');
  const marcasLaticinios = ['itambe', 'itambé', 'batavo', 'aviacao', 'aviação', 'tirolez', 'qualy', 'doriana', 'vigor', 'piracanjuba'];
  
  if (isHorti && item.marca) {
    const marcaNorm = item.marca.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
    if (marcasLaticinios.includes(marcaNorm)) {
      console.warn(`[Auto-Correção] Removendo marca indevida '${item.marca}' de hortifrúti '${item.nome}'`);
      item.marca = null;
      const padrao = CATALOGO_PADRAO_EXPANDIDO.find(p => p.id === item.id || p.nome.toLowerCase() === item.nome.toLowerCase());
      const precoCerto = padrao && padrao.precoMedioDF > 0 ? padrao.precoMedioDF : 3.00;
      item.preco = precoCerto;
      item.precoReferencia = precoCerto;
      item.ultimoPreco = precoCerto;
      if (item.precosMercados) delete item.precosMercados;
    }
  }
}

function sanearTodaListaHortifruti() {
  if (Array.isArray(AppState.listaAtiva)) AppState.listaAtiva.forEach(sanearItemHortifrutiSeCorrompido);
  if (Array.isArray(AppState.catalogo)) AppState.catalogo.forEach(sanearItemHortifrutiSeCorrompido);
}

// Salvar dados com sincronização automática
let timeoutSincronizacao = null;
let timestampUltimaModificacaoLocal = 0;
const timestampsModificacaoLocalItem = {};

function registrarTimestampModificacaoItem(id) {
  if (id) timestampsModificacaoLocalItem[String(id)] = Date.now();
  timestampUltimaModificacaoLocal = Date.now();
}

function salvarEstado(enviarParaNuvem = true) {
  if (enviarParaNuvem) {
    timestampUltimaModificacaoLocal = Date.now();
  }

  if (enviarParaNuvem && !window._finalizandoCompraRapida && typeof sincronizarCompraRapidaNoHistorico === 'function') {
    sincronizarCompraRapidaNoHistorico(false);
  } else if (typeof deduplicarHistoricoCompraRapida === 'function') {
    deduplicarHistoricoCompraRapida();
  }

  // Salva no localStorage como cache rápido
  try {
    localStorage.setItem('app_aba_ativa', AppState.abaAtiva || 'lista');
  } catch (e) {}
  localStorage.setItem('app_compras_irandy_v2', JSON.stringify({
    abaAtiva: AppState.abaAtiva,
    catalogo: AppState.catalogo,
    listaAtiva: AppState.listaAtiva,
    historico: AppState.historico,
    usuarios: AppState.usuarios || [],
    itensExcluidos: AppState.itensExcluidos || [],
    meuPreset: AppState.meuPreset || null,
    listasSalvasNuvem: AppState.listasSalvasNuvem || [],
    presetsEditadosNuvem: AppState.presetsEditadosNuvem || {},
    cotacaoAtiva: AppState.cotacaoAtiva,
    modoNoMercado: AppState.modoNoMercado || false,
    modoResumido: AppState.modoResumido || false,
    exibirCifrao: AppState.exibirCifrao || false,
    exibirMarcaCard: AppState.exibirMarcaCard !== false,
    exibirFavoritoCard: AppState.exibirFavoritoCard !== false,
    exibirCompradorCard: AppState.exibirCompradorCard !== false,
    fundoCompraRapidaClaro: AppState.fundoCompraRapidaClaro !== false,
    mercadoReferencia: (AppState.mercadoReferencia && AppState.mercadoReferencia !== 'todos') ? AppState.mercadoReferencia : 'nenhum',
    modoCotacao: AppState.modoCotacao || 'mais_baratos',
    ordenacaoMercados: AppState.ordenacaoMercados || 'original',
    ultimaModificacao: new Date().toISOString()
  }));

  // Sincroniza com o Firebase se estiver conectado
  if (enviarParaNuvem && FirebaseSync.estaConectado) {
    clearTimeout(timeoutSincronizacao);
    timeoutSincronizacao = setTimeout(() => {
      FirebaseSync.sincronizarComNuvem({
        catalogo: AppState.catalogo,
        listaAtiva: AppState.listaAtiva,
        historico: AppState.historico,
        usuarios: AppState.usuarios || [],
        solicitacoesAcesso: AppState.solicitacoesAcesso || [],
        itensExcluidos: AppState.itensExcluidos || [],
        meuPreset: AppState.meuPreset || null,
        listasSalvasNuvem: AppState.listasSalvasNuvem || [],
        presetsEditadosNuvem: AppState.presetsEditadosNuvem || {},
        mercadoReferencia: AppState.mercadoReferencia || 'nenhum',
        cotacaoAtiva: AppState.cotacaoAtiva !== false,
        modoNoMercado: !!AppState.modoNoMercado,
        modoResumido: !!AppState.modoResumido,
        ultimoEvento: AppState.ultimoEvento || null
      });
    }, 400); // Debounce de 400ms
  }
}

// Registra um evento de sincronização (adição ou desistência) e marca como gerado neste aparelho
function registrarEventoSincronizacao(tipo, itens) {
  const ts = Date.now();
  const listaItens = Array.isArray(itens) ? itens : [itens];
  AppState.ultimoEvento = {
    tipo: tipo || 'adicionado',
    autor: AppState.usuarioAtivo || 'Sioneide',
    icone: AppState.usuarioIcone || (AppState.usuarioAtivo === 'Sioneide' ? '👩' : '👨'),
    itens: listaItens,
    timestamp: ts
  };
  if (!window._eventosGeradosLocalmente) window._eventosGeradosLocalmente = new Set();
  window._eventosGeradosLocalmente.add(String(ts));
  window._ultimoEventoGeradoLocalTs = ts;
  localStorage.setItem('ultimo_evento_notificado_ts', String(ts));
}

// Conectar e gerenciar Nuvem Google (Firebase)
function inicializarNuvem() {
  FirebaseSync.inicializar(
    (dadosNuvem) => {
      if (!dadosNuvem) return;

      const agora = Date.now();
      const ehPrimeiroSnapshot = !window._primeiroSnapshotNuvemRecebido;
      window._primeiroSnapshotNuvemRecebido = true;

      // 1. Verifica se houve novo pedido ou desistência vindo de casa (ex: Patroa Sioneide / Empregada / Filhos)
      if (dadosNuvem.ultimoEvento && dadosNuvem.ultimoEvento.timestamp) {
        const evento = dadosNuvem.ultimoEvento;
        const tsEventoStr = String(evento.timestamp);
        const ultimoProcessadoStr = String(localStorage.getItem('ultimo_evento_notificado_ts') || '0');
        const geradoNesteAparelho = (window._eventosGeradosLocalmente && window._eventosGeradosLocalmente.has(tsEventoStr))
          || (window._ultimoEventoGeradoLocalTs && String(window._ultimoEventoGeradoLocalTs) === tsEventoStr);

        // No primeiro carregamento da página, só mostra se for muito recente (< 45s); depois disso, qualquer novo timestamp dispara na hora (imune a diferença de relógio entre PC e Celular)
        const deveNotificar = !geradoNesteAparelho && (tsEventoStr !== ultimoProcessadoStr) && (
          !ehPrimeiroSnapshot || Math.abs(agora - Number(evento.timestamp)) < 45000
        );

        if (ehPrimeiroSnapshot && !deveNotificar) {
          localStorage.setItem('ultimo_evento_notificado_ts', tsEventoStr);
        }

        if (deveNotificar) {
          const meuNome = (AppState.usuarioAtivo || 'Irandy').toLowerCase().trim();
          const autorEventoRaw = (evento.autor || 'Sioneide').trim();
          const autorEventoNorm = autorEventoRaw.toLowerCase();

          // Se o outro aparelho estiver com o mesmo perfil por engano, exibe Sioneide para identificar casa
          const nomeExibir = (autorEventoNorm && autorEventoNorm !== meuNome) ? autorEventoRaw : 'Sioneide';
          const tipoEvento = evento.tipo || 'adicionado';

          localStorage.setItem('ultimo_evento_notificado_ts', tsEventoStr);

          const itensArrEvento = Array.isArray(evento.itens) ? evento.itens : [evento.itens];
          const ultimoItemEvento = itensArrEvento.length > 0 ? [itensArrEvento[itensArrEvento.length - 1]] : [];

          if (tipoEvento === 'desistiu' || tipoEvento === 'desistiu_cr') {
            window._notificouDesistenciaNesteCiclo = true;
            tocarAvisoSonoroDesistencia();
            exibirAvisoPedidoPatroa(nomeExibir, ultimoItemEvento, evento.icone || '🚫', 'desistiu');

            if (Array.isArray(evento.itens)) {
              evento.itens.forEach(nomeItem => {
                const nomeLimpo = String(nomeItem).replace(/\s*\(\d+x\)\s*$/i, '').replace(/^0*\d+\s*-\s*/i, '').trim();
                const nomeNorm = nomeLimpo.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").trim();
                const pCat = AppState.catalogo.find(p => p.nome.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").trim() === nomeNorm)
                  || AppState.catalogo.find(p => p.nome.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").trim().includes(nomeNorm));
                if (pCat) {
                  if (tipoEvento === 'desistiu_cr') {
                    pCat.compraRapida = false;
                    pCat.compradoCR = false;
                    pCat.novoPedidoCasa = false;
                    if (typeof estadoCompraRapida !== 'undefined' && estadoCompraRapida.selecionadosTemp) {
                      estadoCompraRapida.selecionadosTemp.delete(String(pCat.id));
                    }
                  } else {
                    pCat.selecionado = false;
                    pCat.comprado = false;
                    pCat.novoPedidoCasa = false;
                  }
                }
              });
            }
          } else if (tipoEvento === 'compra_rapida') {
            window._notificouCompraRapidaNesteCiclo = true;
            tocarAvisoSonoroCompraRapida();
            exibirAvisoPedidoPatroa(nomeExibir, ultimoItemEvento, evento.icone || '⚡', 'compra_rapida');

            if (Array.isArray(evento.itens)) {
              const tsNovo = Number(evento.timestamp) || agora;
              evento.itens.forEach((nomeItem, idxItem) => {
                const matchQtde = String(nomeItem).match(/\((\d+)x\)\s*$/i) || String(nomeItem).match(/^0*(\d+)\s*-\s*/i);
                const qtdeExtraida = matchQtde ? parseInt(matchQtde[1], 10) : null;
                const nomeLimpo = String(nomeItem).replace(/\s*\(\d+x\)\s*$/i, '').replace(/^0*\d+\s*-\s*/i, '').trim();
                const nomeNorm = nomeLimpo.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").trim();
                const pCat = AppState.catalogo.find(p => p.nome.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").trim() === nomeNorm)
                  || AppState.catalogo.find(p => p.nome.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").trim().includes(nomeNorm));
                if (pCat) {
                  pCat.compraRapida = true;
                  pCat.compradoCR = false;
                  if (qtdeExtraida && qtdeExtraida > 0) pCat.qtdeCR = qtdeExtraida;
                  pCat.adicionadoPorCR = nomeExibir;
                  pCat.adicionadoEmCR = tsNovo + (evento.itens.length - idxItem);
                }
              });
            }
          } else {
            tocarAvisoSonoroNotificacao();
            exibirAvisoPedidoPatroa(nomeExibir, ultimoItemEvento, evento.icone || '👩', 'adicionado');

            // Marca os itens como novos pedidos de casa no catálogo local
            if (Array.isArray(evento.itens)) {
              evento.itens.forEach(nomeItem => {
                const nomeLimpo = String(nomeItem).replace(/\s*\(\d+x\)\s*$/i, '').replace(/^0*\d+\s*-\s*/i, '').trim();
                const nomeNorm = nomeLimpo.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").trim();
                const pCat = AppState.catalogo.find(p => p.nome.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").trim() === nomeNorm)
                  || AppState.catalogo.find(p => p.nome.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").trim().includes(nomeNorm));
                if (pCat && !pCat.comprado) {
                  pCat.novoPedidoCasa = true;
                  pCat.adicionadoPor = nomeExibir;
                  pCat.adicionadoEm = evento.timestamp;
                }
              });
            }
          }
        }
      }

      // 1.5 Sincroniza lista de itens excluídos pelo Administrador (Irandy)
      if (Array.isArray(dadosNuvem.itensExcluidos)) {
        AppState.itensExcluidos = dadosNuvem.itensExcluidos.map(n => String(n).toLowerCase().trim()).filter(Boolean);
      }
      const setExcluidosNuvem = new Set((AppState.itensExcluidos || []).map(n => String(n).toLowerCase().trim()));

      // 2. Merge Granular no Nível de Item do Catálogo para evitar perda de dados por concorrência
      if (dadosNuvem.catalogo && Array.isArray(dadosNuvem.catalogo)) {
        const catalogoNuvemFiltrado = dadosNuvem.catalogo.filter(it => !setExcluidosNuvem.has((it.nome || '').toLowerCase().trim()));
        const novosItensCRSilenciosos = [];
        const itensCRDesmarcadosSilenciosos = [];
        let autorCRSilencioso = null;

        if (!AppState.catalogo || AppState.catalogo.length === 0) {
          AppState.catalogo = catalogoNuvemFiltrado;
        } else {
          // Remove itens locais que foram excluídos pelo Admin na nuvem
          if (setExcluidosNuvem.size > 0) {
            AppState.catalogo = AppState.catalogo.filter(p => !setExcluidosNuvem.has((p.nome || '').toLowerCase().trim()));
          }
          const idsNuvemVistos = new Set();
          catalogoNuvemFiltrado.forEach(nuvemItem => {
            const normNuvem = (nuvemItem.nome || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').trim();
            let localItem = AppState.catalogo.find(p =>
              String(p.id) === String(nuvemItem.id) ||
              (p.nome || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').trim() === normNuvem
            );
            if (localItem) {
              idsNuvemVistos.add(String(localItem.id));
              const tsLocal = Math.max(
                timestampsModificacaoLocalItem[String(localItem.id)] || 0,
                timestampsModificacaoLocalItem['cr_item_' + String(localItem.id)] || 0
              );
              const modificadoLocalRecente = (tsLocal > 0 && (agora - tsLocal) < 1800) || !!window._finalizandoCompraRapida;

              // Se este item específico NÃO foi modificado recentemente aqui, atualiza com a nuvem
              if (!modificadoLocalRecente) {
                const eraCRAtivo = !!(localItem.compraRapida && !localItem.compradoCR);
                const virouCRAtivo = !!(nuvemItem.compraRapida && !nuvemItem.compradoCR);
                const qtdeCRAntiga = Number(localItem.qtdeCR) || 1;
                const qtdeCRNuvem = Number(nuvemItem.qtdeCR) || 1;
                const tsAdicAntigo = Number(localItem.adicionadoEmCR || localItem.adicionadoEm) || 0;
                const tsAdicNuvem = Number(nuvemItem.adicionadoEmCR || nuvemItem.adicionadoEm) || 0;

                if (virouCRAtivo && (!eraCRAtivo || qtdeCRNuvem !== qtdeCRAntiga || (tsAdicNuvem > tsAdicAntigo + 1500))) {
                  const nomeCurto = (nuvemItem.nome || '').split('(')[0].trim();
                  const q = nuvemItem.qtdeCR || nuvemItem.qtde || 1;
                  novosItensCRSilenciosos.push(`${nomeCurto} (${q}x)`);
                  if (nuvemItem.adicionadoPorCR || nuvemItem.adicionadoPor) {
                    autorCRSilencioso = nuvemItem.adicionadoPorCR || nuvemItem.adicionadoPor;
                  }
                } else if (eraCRAtivo && !virouCRAtivo && !nuvemItem.compradoCR) {
                  const nomeCurto = (localItem.nome || '').split('(')[0].trim();
                  const q = localItem.qtdeCR || localItem.qtde || 1;
                  itensCRDesmarcadosSilenciosos.push(`${nomeCurto} (${q}x)`);
                  if (nuvemItem.adicionadoPorCR || localItem.adicionadoPorCR) {
                    autorCRSilencioso = nuvemItem.adicionadoPorCR || localItem.adicionadoPorCR;
                  }
                }

                const protecaoCRListaNormal = (localItem.compraRapida || nuvemItem.compraRapida) && !nuvemItem._compradoExplicitoListaNormal && !localItem._compradoExplicitoListaNormal;

                localItem.selecionado = !!nuvemItem.selecionado;
                if (protecaoCRListaNormal) {
                  localItem.comprado = false;
                  localItem._compradoExplicitoListaNormal = false;
                  localItem.compradoPor = null;
                  localItem.compradoPorIcone = null;
                  localItem.compradoEm = null;
                } else {
                  localItem.comprado = !!nuvemItem.comprado;
                  localItem._compradoExplicitoListaNormal = !!nuvemItem._compradoExplicitoListaNormal;
                  localItem.compradoPor = nuvemItem.compradoPor || null;
                  localItem.compradoPorIcone = nuvemItem.compradoPorIcone || null;
                  localItem.compradoEm = nuvemItem.compradoEm || null;
                }
                localItem.qtde = nuvemItem.qtde || localItem.qtde || 1;
                localItem.marca = nuvemItem.marca || localItem.marca || null;
                localItem.precoRegistradoMercado = nuvemItem.precoRegistradoMercado || 0;
                localItem.adicionadoPor = nuvemItem.adicionadoPor || localItem.adicionadoPor || null;
                localItem.adicionadoEm = nuvemItem.adicionadoEm || localItem.adicionadoEm || null;
                if (nuvemItem.novoPedidoCasa !== undefined) {
                  localItem.novoPedidoCasa = nuvemItem.novoPedidoCasa;
                }
                localItem.compraRapida = !!nuvemItem.compraRapida;
                localItem.compradoCR = !!nuvemItem.compradoCR;
                localItem.compradoPorCR = nuvemItem.compradoPorCR || null;
                localItem.compradoPorIconeCR = nuvemItem.compradoPorIconeCR || null;
                localItem.compradoEmCR = nuvemItem.compradoEmCR || null;
                localItem.qtdeCR = nuvemItem.qtdeCR || localItem.qtdeCR || 1;
                localItem.precoRegistradoCR = nuvemItem.precoRegistradoCR || 0;
                localItem.adicionadoPorCR = nuvemItem.adicionadoPorCR || localItem.adicionadoPorCR || null;
                localItem.adicionadoEmCR = nuvemItem.adicionadoEmCR || localItem.adicionadoEmCR || null;
              }
            } else {
              // Item novo cadastrado na nuvem
              AppState.catalogo.push(nuvemItem);
              idsNuvemVistos.add(String(nuvemItem.id));
              if (nuvemItem.compraRapida && !nuvemItem.compradoCR) {
                const nomeCurto = (nuvemItem.nome || '').split('(')[0].trim();
                const q = nuvemItem.qtdeCR || nuvemItem.qtde || 1;
                novosItensCRSilenciosos.push(`${nomeCurto} (${q}x)`);
                if (nuvemItem.adicionadoPorCR || nuvemItem.adicionadoPor) {
                  autorCRSilencioso = nuvemItem.adicionadoPorCR || nuvemItem.adicionadoPor;
                }
              }
            }
          });

          // Qualquer item local que não esteja mais na nuvem e não tenha sido modificado localmente agora é desmarcado da Compra Rápida
          AppState.catalogo.forEach(localItem => {
            if (!idsNuvemVistos.has(String(localItem.id))) {
              const tsLocal = Math.max(
                timestampsModificacaoLocalItem[String(localItem.id)] || 0,
                timestampsModificacaoLocalItem['cr_item_' + String(localItem.id)] || 0
              );
              if (!(tsLocal > 0 && (agora - tsLocal) < 1800)) {
                localItem.compraRapida = false;
              }
            }
          });
        }

        // Se a patroa adicionou ou desmarcou itens na Compra Rápida marcando cards diretamente (mesmo sem disparar evento separado), exibe o aviso flutuante apenas do último item!
        if (!ehPrimeiroSnapshot && !window._notificouCompraRapidaNesteCiclo && !window._notificouDesistenciaNesteCiclo) {
          const meuNome = (AppState.usuarioAtivo || 'Irandy').toLowerCase().trim();
          const autorNorm = (autorCRSilencioso || 'Sioneide').toLowerCase().trim();
          const nomeExibir = (autorNorm && autorNorm !== meuNome) ? autorCRSilencioso : 'Sioneide';
          if (novosItensCRSilenciosos.length > 0) {
            const ultimoSilencioso = [novosItensCRSilenciosos[novosItensCRSilenciosos.length - 1]];
            tocarAvisoSonoroCompraRapida();
            exibirAvisoPedidoPatroa(nomeExibir, ultimoSilencioso, '⚡', 'compra_rapida');
          } else if (itensCRDesmarcadosSilenciosos.length > 0) {
            const ultimoDesmarcado = [itensCRDesmarcadosSilenciosos[itensCRDesmarcadosSilenciosos.length - 1]];
            tocarAvisoSonoroDesistencia();
            exibirAvisoPedidoPatroa(nomeExibir, ultimoDesmarcado, '🚫', 'desistiu');
          }
        }
        window._notificouCompraRapidaNesteCiclo = false;
        window._notificouDesistenciaNesteCiclo = false;

        sincronizarListaAtivaComCatalogo();
        if (typeof sincronizarSelecionadosTempCompraRapidaComCatalogo === 'function') {
          sincronizarSelecionadosTempCompraRapidaComCatalogo();
        }
      }

      if (dadosNuvem.historico && Array.isArray(dadosNuvem.historico)) {
        AppState.historico = dadosNuvem.historico;
        if (typeof deduplicarHistoricoCompraRapida === 'function') {
          deduplicarHistoricoCompraRapida();
        }
      }

      if (Array.isArray(dadosNuvem.solicitacoesAcesso)) {
        AppState.solicitacoesAcesso = dadosNuvem.solicitacoesAcesso;
      }

      if (dadosNuvem.usuarios && Array.isArray(dadosNuvem.usuarios) && dadosNuvem.usuarios.length > 0) {
        AppState.usuarios = garantirCadastrosPadraoFamilia(dadosNuvem.usuarios);
        localStorage.setItem('app_usuarios_cadastrados', JSON.stringify(AppState.usuarios));
        verificarAutenticacaoAcesso(true);
        atualizarBadgeUsuarioHeader();
        renderizarGridUsuarios();
      }

      if (dadosNuvem.mercadoReferencia && dadosNuvem.mercadoReferencia !== 'todos') {
        AppState.mercadoReferencia = dadosNuvem.mercadoReferencia;
      }

      if (dadosNuvem.meuPreset && typeof dadosNuvem.meuPreset === 'object') {
        AppState.meuPreset = dadosNuvem.meuPreset;
        localStorage.setItem('meu_preset_usuario_v1', JSON.stringify(dadosNuvem.meuPreset));
      }

      if (Array.isArray(dadosNuvem.listasSalvasNuvem)) {
        AppState.listasSalvasNuvem = dadosNuvem.listasSalvasNuvem;
        localStorage.setItem('listas_salvas_nuvem_v1', JSON.stringify(dadosNuvem.listasSalvasNuvem));
      }

      if (dadosNuvem.presetsEditadosNuvem && typeof dadosNuvem.presetsEditadosNuvem === 'object') {
        AppState.presetsEditadosNuvem = dadosNuvem.presetsEditadosNuvem;
        localStorage.setItem('presets_editados_nuvem_v1', JSON.stringify(dadosNuvem.presetsEditadosNuvem));
        if (typeof sincronizarPresetsPadraoComEdicoesNuvem === 'function') {
          sincronizarPresetsPadraoComEdicoesNuvem();
        }
      }

      // Se o modal de Presets estiver aberto, atualiza a visualização em tempo real
      const modalPresetsEl = document.getElementById('modal-presets-lista');
      if (modalPresetsEl && modalPresetsEl.style.display !== 'none' && modalPresetsEl.style.display !== '') {
        if (typeof atualizarStatusMeuPreset === 'function') atualizarStatusMeuPreset();
        if (typeof renderizarListasSalvasNuvem === 'function') renderizarListasSalvasNuvem();
      }

      // Se o modal de Compra Rápida estiver aberto, atualiza o grid e o rodapé em tempo real para qualquer usuário conectado
      const modalCompraRapidaEl = document.getElementById('modal-compra-rapida');
      if (modalCompraRapidaEl && modalCompraRapidaEl.style.display !== 'none' && modalCompraRapidaEl.style.display !== '') {
        if (typeof renderizarGridCompraRapida === 'function') renderizarGridCompraRapida();
        if (typeof atualizarRodapeModalCompraRapida === 'function') atualizarRodapeModalCompraRapida();
      }

      // No celular (somente mobile), não traga preços até serem registrados
      if (ehDispositivoMobile) {
        if (AppState.listaAtiva) {
          AppState.listaAtiva.forEach(item => {
            if (!item.precoRegistradoMercado) {
              item.precoRegistradoMercado = 0;
              item.preco = 0;
            }
          });
        }
        if (AppState.catalogo) {
          AppState.catalogo.forEach(p => {
            if (!p.precoRegistradoMercado) {
              p.precoRegistradoMercado = 0;
              p.preco = 0;
            }
          });
        }
      }

      salvarEstado(false); // Salva apenas localmente ao receber snapshot da nuvem (evita loop/sobrescrita)
      if (typeof atualizarBadgeCompraRapida === 'function') atualizarBadgeCompraRapida();
      renderizarTudo();
      atualizarContadorSidebarMontar();
    },
    (status) => {
      atualizarBadgeStatus(status);
    }
  );
}

// Reproduz aviso sonoro (Ding-Dong harmônico) via Web Audio API nativa
function tocarAvisoSonoroNotificacao() {
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    
    const tocarNota = (freq, start, duration) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, ctx.currentTime + start);
      gain.gain.setValueAtTime(0.28, ctx.currentTime + start);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + start + duration);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(ctx.currentTime + start);
      osc.stop(ctx.currentTime + start + duration);
    };

    // Ding-Dong de alerta (587Hz -> 880Hz)
    tocarNota(587.33, 0, 0.28);
    tocarNota(880.00, 0.18, 0.48);
  } catch(e) {
    console.warn("Áudio não executado:", e);
  }
}

// Reproduz aviso sonoro especial de Compra Rápida Emergencial (3 toques vibrantes de urgência)
function tocarAvisoSonoroCompraRapida() {
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();

    const tocarNota = (freq, start, duration) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, ctx.currentTime + start);
      gain.gain.setValueAtTime(0.34, ctx.currentTime + start);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + start + duration);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(ctx.currentTime + start);
      osc.stop(ctx.currentTime + start + duration);
    };

    // Toque triplo ascendente de emergência (659Hz -> 880Hz -> 1046Hz)
    tocarNota(659.25, 0, 0.22);
    tocarNota(880.00, 0.16, 0.24);
    tocarNota(1046.50, 0.34, 0.55);
  } catch (e) {
    console.warn("Áudio de compra rápida não executado:", e);
  }
}

// Reproduz aviso sonoro de desistência/cancelamento (tom descendente)
function tocarAvisoSonoroDesistencia() {
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();

    const tocarNota = (freq, start, duration) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, ctx.currentTime + start);
      gain.gain.setValueAtTime(0.32, ctx.currentTime + start);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + start + duration);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(ctx.currentTime + start);
      osc.stop(ctx.currentTime + start + duration);
    };

    // Alerta descendente (659Hz -> 392Hz)
    tocarNota(659.25, 0, 0.25);
    tocarNota(392.00, 0.20, 0.45);
  } catch (e) {
    console.warn("Áudio de desistência não executado:", e);
  }
}

// Escapa caracteres especiais HTML com segurança
function escapeHtml(texto) {
  return String(texto == null ? '' : texto)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

// ========================================================
// PWA: SERVICE WORKER, BADGE NO ÍCONE E NOTIFICAÇÃO NATIVA
// ========================================================

// 1. Registra o Service Worker (permite rodar em background no celular)
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./sw.js').then((reg) => {
      // Service worker ativo
    }).catch((err) => {
      console.warn('Erro ao registrar Service Worker:', err);
    });
  });
}

// 2. Atualiza a bolinha vermelha / número de mensagens no ícone do atalho (App Badging API)
function atualizarBadgeAtalhoCelular(qtd = 0) {
  try {
    const num = Number(qtd) || 0;
    if ('setAppBadge' in navigator) {
      if (num > 0) {
        navigator.setAppBadge(num).catch(() => {});
      } else {
        navigator.clearAppBadge().catch(() => {});
      }
    }
  } catch (e) {}
}

// 3. Solicita permissão para o celular exibir notificações no topo da tela
function solicitarPermissaoNotificacoes() {
  if (!('Notification' in window)) return;
  if (Notification.permission === 'default') {
    try {
      Notification.requestPermission().then((perm) => {
        if (perm === 'granted') {
          atualizarBadgeAtalhoCelular();
        }
      }).catch(() => {});
    } catch(e) {}
  }
}

// Escuta o primeiro toque do usuário na tela para liberar a permissão sem bloqueio do navegador
window.addEventListener('click', () => {
  solicitarPermissaoNotificacoes();
}, { once: true });

// 4. Dispara alerta nativo no sistema operacional (desce na barra de status do celular)
async function dispararNotificacaoSistemaCelular(titulo, corpo, qtdBadge = 1) {
  try {
    // Atualiza imediatamente a bolinha no ícone do atalho
    atualizarBadgeAtalhoCelular(qtdBadge);

    if (!('Notification' in window) || Notification.permission !== 'granted') {
      return;
    }

    const payload = {
      body: corpo,
      icon: './icone_lista.ico',
      badge: './icone_lista.ico',
      vibrate: [320, 100, 320, 100, 450],
      tag: 'pedido-patroa-' + Date.now(),
      renotify: true,
      data: { url: './index.html' }
    };

    // Tenta exibir pelo Service Worker (ideal para Android PWA em segundo plano)
    if ('serviceWorker' in navigator) {
      try {
        const reg = await navigator.serviceWorker.getRegistration();
        if (reg && typeof reg.showNotification === 'function') {
          return reg.showNotification(titulo, payload);
        }
      } catch (errSw) {}
    }

    // Fallback para Notification direta
    return new Notification(titulo, payload);
  } catch (e) {
    console.warn('Não foi possível disparar notificação nativa:', e);
  }
}

function formatarItemAvisoPatroa(itemStr) {
  if (!itemStr) return null;
  let str = String(itemStr).trim();
  let qtde = null;
  let nomeLimpo = str;

  const matchHifen = str.match(/^0*(\d+)\s*-\s*(.+)$/i);
  if (matchHifen) {
    qtde = parseInt(matchHifen[1], 10);
    nomeLimpo = matchHifen[2].trim();
  } else {
    const matchJaFmt = str.match(/^0*(\d+)x\s+(.+)$/i);
    if (matchJaFmt) {
      qtde = parseInt(matchJaFmt[1], 10);
      nomeLimpo = matchJaFmt[2].trim();
    } else {
      const matchQtdeDe = str.match(/^0*(\d+)\s*qtde\s+de\s+(.+)$/i);
      if (matchQtdeDe) {
        qtde = parseInt(matchQtdeDe[1], 10);
        nomeLimpo = matchQtdeDe[2].trim();
      } else {
        const matchQtdeSufixo = str.match(/\((\d+)x\)\s*$/i);
        if (matchQtdeSufixo) {
          qtde = parseInt(matchQtdeSufixo[1], 10);
          nomeLimpo = str.replace(/\s*\(\d+x\)\s*$/i, '').trim();
        }
      }
    }
  }

  nomeLimpo = nomeLimpo.replace(/^[-\s|]+/, '').replace(/[-\s|]+$/, '').trim();

  if (!qtde && typeof AppState !== 'undefined' && Array.isArray(AppState.catalogo)) {
    const nomeNorm = nomeLimpo.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").trim();
    const p = AppState.catalogo.find(x => (x.nome || '').toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").trim() === nomeNorm)
      || AppState.catalogo.find(x => (x.nome || '').toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").trim().includes(nomeNorm));
    if (p) {
      qtde = p.qtdeCR || p.qtde || p.quantidade || 1;
    }
  }

  // Remove sufixo de embalagem entre parênteses (ex: "(Caixa 1L)", "(kg)") para exibir o nome limpo
  nomeLimpo = nomeLimpo.split('(')[0].replace(/^[-\s|]+/, '').replace(/[-\s|]+$/, '').trim() || nomeLimpo;
  if (nomeLimpo.length > 20) {
    nomeLimpo = nomeLimpo.slice(0, 20) + '...';
  }

  if (!qtde || isNaN(qtde)) {
    qtde = 1;
  }
  const qtdePad = String(qtde).padStart(2, '0');
  return { qtde: qtdePad, nome: nomeLimpo };
}

// Banner Flutuante de Pedido, Compra Rápida ou Desistência da Patroa (Sioneide)
// Exibe SEMPRE apenas o último/único item (substituindo o anterior imediatamente) no formato: xx - Item
let timerAvisoPatroa = null;
function exibirAvisoPedidoPatroa(autor, itens, icone = '👩', tipo = 'adicionado') {
  const banner = document.getElementById('toast-aviso-patroa');
  const tituloEl = document.getElementById('toast-patroa-titulo');
  const itensEl = document.getElementById('toast-patroa-itens');
  const iconeEl = banner ? banner.querySelector('.toast-patroa-icone') : null;
  if (!banner) return;

  const nomeRaw = (autor || 'Sioneide').trim();
  const nomeUpper = nomeRaw.toUpperCase();
  const listaItensArr = Array.isArray(itens) ? itens : [String(itens)];
  const itensFormatados = listaItensArr.map(formatarItemAvisoPatroa).filter(Boolean);
  const ultimoItem = itensFormatados.length > 0 ? itensFormatados[itensFormatados.length - 1] : null;
  const htmlItens = ultimoItem
    ? `<span class="toast-item-qtde-destaque">${ultimoItem.qtde}</span> - <span class="toast-item-nome-texto">${escapeHtml(ultimoItem.nome)}</span>`
    : '';

  const dAgora = new Date();
  const hh = String(dAgora.getHours()).padStart(2, '0');
  const mm = String(dAgora.getMinutes()).padStart(2, '0');
  const horaStr = `${hh}:${mm}`;

  banner.classList.remove('modo-desistencia', 'modo-compra-rapida');

  if (tipo === 'desistiu' || tipo === 'desistiu_cr') {
    banner.classList.add('modo-desistencia');
    if (iconeEl) {
      iconeEl.textContent = '';
      iconeEl.style.display = 'none';
    }
    if (tituloEl) {
      tituloEl.innerHTML = `<strong class="toast-patroa-nome-autor">${escapeHtml(nomeUpper)}</strong> disse que NÃO precisa comprar mais:`;
    }
    if (itensEl) {
      itensEl.innerHTML = htmlItens;
    }
  } else if (tipo === 'compra_rapida') {
    banner.classList.add('modo-compra-rapida');
    if (iconeEl) {
      iconeEl.textContent = '⚡';
      iconeEl.style.display = 'inline-flex';
    }
    if (tituloEl) {
      tituloEl.innerHTML = `<strong class="toast-patroa-nome-autor">${escapeHtml(nomeUpper)}</strong> pediu pra comprar <span class="toast-patroa-badge-tempo">HOJE  ${horaStr}</span>`;
    }
    if (itensEl) {
      itensEl.innerHTML = htmlItens;
    }
  } else {
    if (iconeEl) {
      iconeEl.textContent = '⚡';
      iconeEl.style.display = 'inline-flex';
    }
    if (tituloEl) {
      tituloEl.innerHTML = `<strong class="toast-patroa-nome-autor">${escapeHtml(nomeUpper)}</strong> pediu pra comprar <span class="toast-patroa-badge-tempo">HOJE  ${horaStr}</span>`;
    }
    if (itensEl) {
      itensEl.innerHTML = htmlItens;
    }
  }

  // Dispara notificação nativa no sistema operacional do celular (se em segundo plano ou tela minimizada)
  const textoLimpoUnico = ultimoItem ? `${ultimoItem.qtde} - ${ultimoItem.nome}` : '';
  if (tipo === 'compra_rapida' || tipo === 'adicionado') {
    const tituloPush = `${nomeUpper} pediu pra comprar HOJE:`;
    dispararNotificacaoSistemaCelular(tituloPush, textoLimpoUnico || 'Novo item de compra rápida!', 1);
  } else if (tipo === 'desistiu' || tipo === 'desistiu_cr') {
    dispararNotificacaoSistemaCelular(`${nomeUpper} disse que NÃO precisa comprar mais:`, textoLimpoUnico || 'Item desmarcado', 0);
  }

  banner.classList.add('visivel');
  banner.style.setProperty('display', 'flex', 'important');
  banner.style.setProperty('opacity', '1', 'important');
  banner.style.setProperty('pointer-events', 'auto', 'important');
  banner.style.setProperty('transform', 'translateX(-50%) translateY(0)', 'important');

  // Vibração no celular
  if (typeof navigator !== 'undefined' && navigator.vibrate) {
    try {
      if (tipo === 'compra_rapida') {
        navigator.vibrate([320, 100, 320, 100, 480]);
      } else if (tipo === 'desistiu' || tipo === 'desistiu_cr') {
        navigator.vibrate([300, 120, 300, 120, 300]);
      } else {
        navigator.vibrate([250, 100, 250]);
      }
    } catch(e){}
  }

  // Some automaticamente depois de alguns segundos (10s para desistência, 25s para compra rápida, 18s para pedido)
  clearTimeout(timerAvisoPatroa);
  const tempoExibicao = (tipo === 'desistiu' || tipo === 'desistiu_cr') ? 10000 : (tipo === 'compra_rapida' ? 25000 : 18000);
  timerAvisoPatroa = setTimeout(() => {
    fecharAvisoPatroa();
  }, tempoExibicao);
}

function irParaCompraAoClicarAvisoPatroa(event) {
  if (event && event.target && event.target.closest('.toast-patroa-fechar')) return;
  fecharAvisoPatroa();
  if (typeof navegarParaAba === 'function') {
    navegarParaAba('lista');
  }
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function fecharAvisoPatroa() {
  const banner = document.getElementById('toast-aviso-patroa');
  if (banner) {
    banner.classList.remove('visivel');
    banner.classList.remove('modo-desistencia');
    banner.classList.remove('modo-compra-rapida');
    banner.style.setProperty('display', 'none', 'important');
    banner.style.removeProperty('opacity');
    banner.style.removeProperty('pointer-events');
    banner.style.removeProperty('transform');
  }
  clearTimeout(timerAvisoPatroa);
}

// ========================================================
// GESTOR DE USUÁRIOS DINÂMICO & PORTARIA DE ACESSO (LOGIN)
// ========================================================
let usuarioEmEdicaoId = null;

const USUARIOS_FAMILIA_PADRAO = [
  {
    id: 'usr_irandy',
    nome: 'Irandy',
    icone: '👨',
    papel: 'Administrador',
    email: 'irandyalves@gmail.com',
    celular: '61 99641-0996',
    admin: true
  },
  {
    id: 'usr_sioneide',
    nome: 'Sioneide',
    icone: '👩',
    papel: 'Patroa',
    email: 'sioneid@gmail.com',
    celular: '61 99641-0998',
    admin: false
  },
  {
    id: 'usr_pitucha',
    nome: 'Pitucha',
    icone: '👵',
    papel: 'Filha',
    email: 'stelazzalves@gmai.com',
    celular: '61 99611-0425',
    admin: false
  },
  {
    id: 'usr_pitucho',
    nome: 'Pitucho',
    icone: '👦',
    papel: 'Filho',
    email: 'moai.do.morro@gmail.com',
    celular: '61 99112-0246',
    admin: false
  }
];

function garantirCadastrosPadraoFamilia(lista) {
  const resultado = Array.isArray(lista) ? lista.map(u => ({ ...u })) : [];

  // Migra eventual registro antigo 'Pichuco' para 'Pitucho'
  resultado.forEach(u => {
    if ((u.nome || '').toLowerCase().trim() === 'pichuco' || u.id === 'usr_pichuco') {
      u.id = 'usr_pitucho';
      u.nome = 'Pitucho';
    }
  });

  USUARIOS_FAMILIA_PADRAO.forEach(padrao => {
    const existente = resultado.find(u =>
      u.id === padrao.id ||
      (u.nome || '').toLowerCase().trim() === padrao.nome.toLowerCase().trim()
    );
    if (existente) {
      existente.id = padrao.id;
      if (!existente.email) existente.email = padrao.email;
      if (!existente.celular) existente.celular = padrao.celular;
      if (!existente.papel || existente.papel === 'Marido / No Mercado' || existente.papel === 'Patroa / Pedidos' || existente.papel === 'filha' || existente.papel === 'filho') {
        existente.papel = padrao.papel;
      }
      existente.admin = !!padrao.admin;
    } else {
      resultado.push({ ...padrao });
    }
  });

  return resultado;
}

function carregarUsuariosCadastrados() {
  const salvos = localStorage.getItem('app_usuarios_cadastrados');
  if (salvos) {
    try {
      const parsed = JSON.parse(salvos);
      if (Array.isArray(parsed) && parsed.length > 0) {
        AppState.usuarios = garantirCadastrosPadraoFamilia(parsed);
        localStorage.setItem('app_usuarios_cadastrados', JSON.stringify(AppState.usuarios));
        return;
      }
    } catch (e) {
      console.warn("Erro ao ler usuarios cadastrados:", e);
    }
  }
  AppState.usuarios = garantirCadastrosPadraoFamilia([]);
  localStorage.setItem('app_usuarios_cadastrados', JSON.stringify(AppState.usuarios));
}

function salvarUsuariosCadastrados() {
  localStorage.setItem('app_usuarios_cadastrados', JSON.stringify(AppState.usuarios || []));
  salvarEstado(true);
}

function normalizarCelularLogin(valor) {
  const digitos = String(valor || '').replace(/\D/g, '');
  if (digitos.length >= 9) return digitos.slice(-9);
  if (digitos.length === 8) return digitos;
  return '';
}

function normalizarEmailLogin(valor) {
  let em = String(valor || '').toLowerCase().trim();
  if (!em.includes('@')) return '';
  em = em.replace(/@gmai\.com$/, '@gmail.com');
  if (em === 'sioneide@gmail.com') em = 'sioneid@gmail.com';
  return em;
}

function buscarUsuarioPorCredencial(termoRaw) {
  const termo = String(termoRaw || '').trim();
  if (!termo) return null;

  const celBusca = normalizarCelularLogin(termo);
  const emailBusca = normalizarEmailLogin(termo);
  const emailLiteral = termo.toLowerCase();

  return (AppState.usuarios || []).find(u => {
    if (celBusca) {
      const celUsr = normalizarCelularLogin(u.celular || '');
      if (celUsr && celUsr === celBusca) return true;
    }
    if (emailBusca || emailLiteral.includes('@')) {
      const emUsrNorm = normalizarEmailLogin(u.email || '');
      const emUsrLit = String(u.email || '').toLowerCase().trim();
      if ((emailBusca && emUsrNorm === emailBusca) || (emUsrLit && emUsrLit === emailLiteral)) {
        return true;
      }
    }
    return false;
  }) || null;
}

function verificarAutenticacaoAcesso(veioDaNuvem = false) {
  const modalLogin = document.getElementById('modal-login-portaria');
  if (!modalLogin) return;

  // Inicializa listener da Conta Google (Firebase Auth) uma única vez
  if (!window._firebaseAuthGoogleInicializado) {
    inicializarAutenticacaoGoogle();
  }

  // 1. Verifica se já existe sessão autenticada neste aparelho
  const sessaoStr = localStorage.getItem('app_login_autorizado_v1');
  if (sessaoStr) {
    try {
      const sessao = JSON.parse(sessaoStr);
      const usrEncontrado = (AppState.usuarios || []).find(u =>
        u.id === sessao.id ||
        (u.nome || '').toLowerCase().trim() === String(sessao.nome || '').toLowerCase().trim()
      ) || buscarUsuarioPorCredencial(sessao.credencial || '');

      if (usrEncontrado) {
        AppState.usuarioAtivo = usrEncontrado.nome;
        AppState.usuarioIcone = usrEncontrado.icone || '👤';
        localStorage.setItem('usuario_nome_ativo', usrEncontrado.nome);
        localStorage.setItem('usuario_icone_ativo', usrEncontrado.icone || '👤');
        modalLogin.style.display = 'none';
        atualizarBadgeUsuarioHeader();
        return;
      }
    } catch (e) {}
  }

  // 2. Verifica se havia uma solicitação pendente que acabou de ser aprovada pelo Admin
  const pendenteStr = localStorage.getItem('app_solicitacao_pendente_v1');
  if (pendenteStr) {
    try {
      const pend = JSON.parse(pendenteStr);
      const aprovado = buscarUsuarioPorCredencial(pend.celular || pend.email || '');
      if (aprovado) {
        localStorage.removeItem('app_solicitacao_pendente_v1');
        efetivarLoginUsuario(aprovado, 'aprovado');
        return;
      }
    } catch (e) {}
  }

  // 3. Caso contrário, exibe a Portaria de Login
  modalLogin.style.display = 'flex';
}

function inicializarAutenticacaoGoogle() {
  if (typeof firebase === 'undefined' || typeof firebase.auth !== 'function') return;
  try {
    if (!firebase.apps.length && typeof FirebaseSync !== 'undefined' && FirebaseSync.carregarConfig()) {
      firebase.initializeApp(FirebaseSync.config);
    }
    window._firebaseAuthGoogleInicializado = true;
    const auth = firebase.auth();

    // Mantém logado para sempre no celular/PC após o 1º toque
    auth.setPersistence(firebase.auth.Auth.Persistence.LOCAL).catch(() => {});

    // Captura retorno caso o celular tenha usado redirect em vez de popup
    auth.getRedirectResult().then((result) => {
      if (result && result.user) {
        processarUsuarioAutenticadoGoogle(result.user);
      }
    }).catch((err) => {
      if (err && err.code) mostrarErroGoogleAuth(err);
    });

    // Se o aparelho já estiver autenticado no Firebase Auth, valida automaticamente
    auth.onAuthStateChanged((user) => {
      if (user && user.email) {
        const sessaoAtual = localStorage.getItem('app_login_autorizado_v1');
        if (!sessaoAtual) {
          processarUsuarioAutenticadoGoogle(user, true);
        }
      }
    });
  } catch (e) {
    console.warn('Aviso ao inicializar Firebase Auth:', e);
  }
}

function processarUsuarioAutenticadoGoogle(googleUser, silencioso = false) {
  if (!googleUser || !googleUser.email) return;
  const emailGoogle = String(googleUser.email).toLowerCase().trim();
  const erroEl = document.getElementById('msg-erro-login-portaria');

  const usrAutorizado = buscarUsuarioPorCredencial(emailGoogle);
  if (usrAutorizado) {
    if (erroEl) erroEl.style.display = 'none';
    efetivarLoginUsuario(usrAutorizado, 'google');
  } else if (!silencioso) {
    if (erroEl) {
      erroEl.innerHTML = `🚫 A conta Google <strong>${escapeHtml(emailGoogle)}</strong> não está na lista de autorizados.<br><small>Toque abaixo em <strong>"Solicitar Acesso ao Administrador"</strong> para enviar seu pedido ao Irandy.</small>`;
      erroEl.style.display = 'block';
    }
    //Já deixa pré-preenchido caso queira solicitar acesso
    const inpNome = document.getElementById('input-solicitacao-nome');
    const inpEmail = document.getElementById('input-solicitacao-email');
    if (inpNome && !inpNome.value && googleUser.displayName) inpNome.value = googleUser.displayName;
    if (inpEmail) inpEmail.value = emailGoogle;
  }
}

function mostrarErroGoogleAuth(err) {
  const erroEl = document.getElementById('msg-erro-login-portaria');
  if (!erroEl) return;
  const code = (err && err.code) || '';
  if (code === 'auth/popup-closed-by-user' || code === 'auth/cancelled-popup-request') {
    return;
  }
  if (code === 'auth/operation-not-allowed' || code === 'auth/configuration-not-found') {
    erroEl.innerHTML = `⚠️ <strong>Falta ativar 1 chave no painel Google Firebase:</strong><br>Acesse <a href="https://console.firebase.google.com/project/lista-compras-d55dc/authentication/providers" target="_blank" style="color:#2563EB;font-weight:800;text-decoration:underline;">Firebase Authentication → Sign-in method</a>, clique em <strong>Google → Ativar → Salvar</strong>.`;
    erroEl.style.display = 'block';
    return;
  }
  if (code === 'auth/unauthorized-domain') {
    const dominioAtual = window.location.hostname || 'este domínio';
    erroEl.innerHTML = `⚠️ Adicione o domínio <strong>${escapeHtml(dominioAtual)}</strong> em <a href="https://console.firebase.google.com/project/lista-compras-d55dc/authentication/settings" target="_blank" style="color:#2563EB;font-weight:800;text-decoration:underline;">Authentication → Settings → Domínios Autorizados</a>.`;
    erroEl.style.display = 'block';
    return;
  }
  erroEl.innerHTML = `⚠️ Não foi possível concluir o login Google (${escapeHtml(code || err.message || 'erro')}).`;
  erroEl.style.display = 'block';
}

async function entrarComContaGoogle() {
  const erroEl = document.getElementById('msg-erro-login-portaria');
  const btnGoogle = document.getElementById('btn-entrar-google-portaria');
  if (erroEl) erroEl.style.display = 'none';

  if (typeof firebase === 'undefined' || typeof firebase.auth !== 'function') {
    if (erroEl) {
      erroEl.textContent = '⚠️ SDK do Google Auth ainda carregando. Tente novamente em 2 segundos.';
      erroEl.style.display = 'block';
    }
    return;
  }

  try {
    if (!window._firebaseAuthGoogleInicializado) {
      inicializarAutenticacaoGoogle();
    }
    if (btnGoogle) {
      btnGoogle.disabled = true;
      btnGoogle.style.opacity = '0.75';
    }

    const auth = firebase.auth();
    const provider = new firebase.auth.GoogleAuthProvider();
    provider.setCustomParameters({ prompt: 'select_account' });

    try {
      const result = await auth.signInWithPopup(provider);
      if (result && result.user) {
        processarUsuarioAutenticadoGoogle(result.user);
      }
    } catch (popupErr) {
      const pCode = (popupErr && popupErr.code) || '';
      // Se estiver no navegador interno do WhatsApp ou celular bloqueando popup, usa Redirect automático
      if (pCode === 'auth/popup-blocked' || pCode === 'auth/operation-not-supported-in-this-environment') {
        await auth.signInWithRedirect(provider);
        return;
      }
      mostrarErroGoogleAuth(popupErr);
    }
  } finally {
    if (btnGoogle) {
      btnGoogle.disabled = false;
      btnGoogle.style.opacity = '1';
    }
  }
}

function efetivarLoginUsuario(usr, metodo = 'credencial') {
  if (!usr) return;
  localStorage.setItem('app_login_autorizado_v1', JSON.stringify({
    id: usr.id,
    nome: usr.nome,
    credencial: usr.email || usr.celular || '',
    metodo: metodo,
    loginEm: Date.now()
  }));
  AppState.usuarioAtivo = usr.nome;
  AppState.usuarioIcone = usr.icone || '👤';
  localStorage.setItem('usuario_nome_ativo', usr.nome);
  localStorage.setItem('usuario_icone_ativo', usr.icone || '👤');

  const modalLogin = document.getElementById('modal-login-portaria');
  if (modalLogin) modalLogin.style.display = 'none';

  atualizarBadgeUsuarioHeader();
  renderizarGridUsuarios();
  renderizarDespensa();
  renderizarListaCompras();
  mostrarNotificacaoToast(`🔓 Bem-vindo(a), ${usr.icone || '👤'} ${usr.nome} (${usr.papel || 'Acesso Liberado'})!`);
}

function realizarLoginPortaria() {
  const input = document.getElementById('input-login-credencial');
  const erroEl = document.getElementById('msg-erro-login-portaria');
  const valor = input ? input.value.trim() : '';

  if (!valor) {
    if (erroEl) {
      erroEl.textContent = '⚠️ Use o botão "Entrar com o Google" acima ou digite seu celular/e-mail.';
      erroEl.style.display = 'block';
    }
    if (input) input.focus();
    return;
  }

  const usr = buscarUsuarioPorCredencial(valor);
  if (usr) {
    // Proteção extra: O perfil Administrador (Irandy) exige Login oficial com a Conta Google se digitarem apenas o telefone
    if (usr.admin && !valor.toLowerCase().includes('irandyalves@gmail.com')) {
      if (erroEl) {
        erroEl.innerHTML = '🔒 <strong>Proteção do Administrador:</strong> Para entrar como <strong>Irandy</strong>, clique no botão <strong>"Entrar com o Google"</strong> acima (protegido contra uso do seu número por terceiros).';
        erroEl.style.display = 'block';
      }
      return;
    }
    if (erroEl) erroEl.style.display = 'none';
    if (input) input.value = '';
    efetivarLoginUsuario(usr, 'credencial');
  } else {
    if (erroEl) {
      erroEl.innerHTML = '🚫 Celular ou e-mail não encontrado na lista de autorizados.<br><small>Clique em <strong>"Entrar com o Google"</strong> ou solicite acesso abaixo.</small>';
      erroEl.style.display = 'block';
    }
  }
}

function alternarFormSolicitarCadastroPortaria(mostrar) {
  const boxLogin = document.getElementById('box-portaria-login');
  const boxCadastro = document.getElementById('box-portaria-cadastro');
  const erroEl = document.getElementById('msg-erro-login-portaria');
  if (erroEl) erroEl.style.display = 'none';
  if (boxLogin) boxLogin.style.display = mostrar ? 'none' : 'block';
  if (boxCadastro) boxCadastro.style.display = mostrar ? 'block' : 'none';
}

function enviarSolicitacaoAcessoPortaria() {
  const inpNome = document.getElementById('input-solicitacao-nome');
  const inpPapel = document.getElementById('input-solicitacao-papel');
  const inpCel = document.getElementById('input-solicitacao-celular');
  const inpEmail = document.getElementById('input-solicitacao-email');
  const msgStatus = document.getElementById('msg-status-solicitacao-portaria');

  const nome = inpNome ? inpNome.value.trim() : '';
  const papel = inpPapel ? inpPapel.value.trim() : 'Convidado(a)';
  const celular = inpCel ? inpCel.value.trim() : '';
  const email = inpEmail ? inpEmail.value.trim() : '';

  if (!nome || (!celular && !email)) {
    if (msgStatus) {
      msgStatus.style.display = 'block';
      msgStatus.style.color = '#DC2626';
      msgStatus.textContent = '⚠️ Informe seu Nome e pelo menos o Celular ou E-mail.';
    }
    return;
  }

  // Se já for um usuário autorizado, já entra direto
  const jaCadastrado = buscarUsuarioPorCredencial(celular) || buscarUsuarioPorCredencial(email);
  if (jaCadastrado && !jaCadastrado.admin) {
    efetivarLoginUsuario(jaCadastrado);
    return;
  }

  const novaReq = {
    id: 'req_' + Date.now(),
    nome: capitalizar(nome),
    papel: papel || 'Família',
    celular: celular,
    email: email.toLowerCase(),
    icone: '👤',
    criadoEm: new Date().toISOString()
  };

  if (!Array.isArray(AppState.solicitacoesAcesso)) AppState.solicitacoesAcesso = [];
  AppState.solicitacoesAcesso.push(novaReq);
  localStorage.setItem('app_solicitacao_pendente_v1', JSON.stringify(novaReq));
  salvarEstado(true);

  if (msgStatus) {
    msgStatus.style.display = 'block';
    msgStatus.style.color = '#059669';
    msgStatus.innerHTML = '⏳ <strong>Solicitação enviada para Irandy (Administrador)!</strong><br>Assim que ele aprovar, seu acesso será liberado automaticamente.';
  }
}

function aprovarSolicitacaoAcesso(reqId) {
  if (!ehUsuarioAdmin()) return;
  const listaReq = Array.isArray(AppState.solicitacoesAcesso) ? AppState.solicitacoesAcesso : [];
  const req = listaReq.find(r => r.id === reqId);
  if (!req) return;

  const novoUsr = {
    id: 'usr_' + Date.now(),
    nome: capitalizar(req.nome),
    icone: req.icone || '👤',
    papel: req.papel || 'Família',
    celular: req.celular || '',
    email: req.email || '',
    admin: false
  };

  AppState.usuarios.push(novoUsr);
  AppState.solicitacoesAcesso = listaReq.filter(r => r.id !== reqId);
  salvarUsuariosCadastrados();
  renderizarGridUsuarios();
  mostrarNotificacaoToast(`✅ Acesso de "${novoUsr.nome}" aprovado e liberado!`);
}

function recusarSolicitacaoAcesso(reqId) {
  if (!ehUsuarioAdmin()) return;
  AppState.solicitacoesAcesso = (AppState.solicitacoesAcesso || []).filter(r => r.id !== reqId);
  salvarEstado(true);
  renderizarGridUsuarios();
  mostrarNotificacaoToast('🗑️ Solicitação recusada.');
}

function fazerLogoutPortaria() {
  localStorage.removeItem('app_login_autorizado_v1');
  try {
    if (typeof firebase !== 'undefined' && typeof firebase.auth === 'function') {
      firebase.auth().signOut().catch(() => {});
    }
  } catch (e) {}
  fecharModal('modal-perfil-usuario');
  alternarFormSolicitarCadastroPortaria(false);
  verificarAutenticacaoAcesso(false);
}

function atualizarBadgeUsuarioHeader() {
  const icoEl = document.getElementById('ico-perfil-header');
  const nomeEl = document.getElementById('nome-perfil-header');
  const nomeAtivo = AppState.usuarioAtivo || 'Irandy';

  if (icoEl) {
    icoEl.textContent = '';
    icoEl.style.display = 'none';
  }
  if (nomeEl) nomeEl.textContent = nomeAtivo;
  if (typeof atualizarBotaoDeletarLoteHeader === 'function') {
    atualizarBotaoDeletarLoteHeader();
  }
}

function abrirModalPerfilUsuario() {
  const modal = document.getElementById('modal-perfil-usuario');
  if (!modal) return;
  cancelarEdicaoUsuario();
  atualizarBadgeUsuarioHeader();
  renderizarGridUsuarios();
  modal.style.display = 'flex';
}

function renderizarGridUsuarios() {
  const grid = document.getElementById('grid-usuarios-cards');
  if (!grid) return;

  const isAdmin = ehUsuarioAdmin();
  const painelNovo = document.getElementById('painel-novo-usuario');
  if (painelNovo && !usuarioEmEdicaoId) {
    painelNovo.style.display = isAdmin ? 'block' : 'none';
  }

  // Renderiza solicitações pendentes para o Admin Irandy
  const boxPendentes = document.getElementById('box-solicitacoes-pendentes-admin');
  if (boxPendentes) {
    const reqs = Array.isArray(AppState.solicitacoesAcesso) ? AppState.solicitacoesAcesso : [];
    if (isAdmin && reqs.length > 0) {
      boxPendentes.style.display = 'block';
      boxPendentes.innerHTML = `
        <div style="font-size: 0.78rem; font-weight: 800; color: #B45309; margin-bottom: 6px;">
          🔔 Solicitações de Acesso Pendentes (${reqs.length})
        </div>
        ${reqs.map(r => `
          <div style="display: flex; align-items: center; justify-content: space-between; gap: 8px; padding: 6px 8px; background: #FFFFFF; border: 1px solid #FDE68A; border-radius: 6px; margin-bottom: 4px;">
            <div style="font-size: 0.74rem; line-height: 1.3;">
              <strong>${escapeHtml(r.nome)}</strong> (${escapeHtml(r.papel || 'Família')})<br>
              <span style="color: #64748B;">${escapeHtml(r.celular || '')} ${r.email ? '• ' + escapeHtml(r.email) : ''}</span>
            </div>
            <div style="display: flex; gap: 4px; flex-shrink: 0;">
              <button type="button" onclick="aprovarSolicitacaoAcesso('${r.id}')" style="background: #10B981; color: white; border: none; border-radius: 5px; padding: 4px 8px; font-size: 0.7rem; font-weight: 700; cursor: pointer;">✓ Aprovar</button>
              <button type="button" onclick="recusarSolicitacaoAcesso('${r.id}')" style="background: #FEE2E2; color: #DC2626; border: none; border-radius: 5px; padding: 4px 8px; font-size: 0.7rem; font-weight: 700; cursor: pointer;">✕</button>
            </div>
          </div>
        `).join('')}
      `;
    } else {
      boxPendentes.style.display = 'none';
    }
  }

  const nomeAtivo = (AppState.usuarioAtivo || 'Irandy').toLowerCase().trim();
  grid.innerHTML = '';

  (AppState.usuarios || []).forEach(usr => {
    const isAtivo = (usr.nome.toLowerCase().trim() === nomeAtivo);
    const card = document.createElement('div');
    card.className = `btn-perfil-card-opcao ${isAtivo ? 'selecionado' : ''}`;
    card.id = `card-usr-${usr.id}`;

    const iconeEscapado = (usr.icone || '👤');
    const contatoInfo = [usr.celular, usr.email].filter(Boolean).join(' • ');

    card.innerHTML = `
      ${isAdmin ? `
      <div class="perfil-card-acoes-topo">
        <button type="button" class="btn-acao-perfil btn-editar-perfil" onclick="iniciarEdicaoUsuario('${usr.id}', event)" title="Editar nome, celular, e-mail e papel">✏️</button>
        ${(AppState.usuarios || []).length > 1 && !usr.admin ? `
          <button type="button" class="btn-acao-perfil btn-excluir-perfil" onclick="removerUsuarioPerfil('${usr.id}', event)" title="Excluir este perfil">🗑️</button>
        ` : ''}
      </div>
      ` : ''}
      <div class="perfil-avatar">${iconeEscapado}</div>
      <strong class="perfil-nome">${escapeHtml(usr.nome)}</strong>
      <span class="perfil-desc">${escapeHtml(usr.papel || 'Usuário')}</span>
      ${contatoInfo ? `<span class="perfil-contato-mini" style="font-size: 0.62rem; color: #64748B; text-align: center; line-height: 1.2; margin-top: 2px; word-break: break-all;">${escapeHtml(usr.celular || '')}<br>${escapeHtml(usr.email || '')}</span>` : ''}
      ${isAtivo ? '<span class="badge-perfil-ativo">✓ Logado</span>' : ''}
    `;

    card.onclick = (e) => {
      if (!e.target.closest('.perfil-card-acoes-topo')) {
        if (isAtivo) {
          fecharModal('modal-perfil-usuario');
          return;
        }
        // Somente o Admin Irandy pode alternar direto; demais perfis precisam autenticar com o celular/e-mail do perfil desejado
        if (isAdmin) {
          efetivarLoginUsuario(usr);
          fecharModal('modal-perfil-usuario');
        } else {
          mostrarNotificacaoToast(`🔒 Para entrar como ${usr.nome}, clique em "Trocar Conta / Sair" e informe o celular ou e-mail de ${usr.nome}.`);
        }
      }
    };

    grid.appendChild(card);
  });
}

function ehUsuarioAdmin() {
  return (AppState.usuarioAtivo || 'Irandy').toLowerCase().trim() === 'irandy';
}

function selecionarPerfilUsuario(nome, icone) {
  AppState.usuarioAtivo = nome;
  AppState.usuarioIcone = icone;
  localStorage.setItem('usuario_nome_ativo', nome);
  localStorage.setItem('usuario_icone_ativo', icone);
  atualizarBadgeUsuarioHeader();
  renderizarGridUsuarios();
  renderizarDespensa();
  fecharModal('modal-perfil-usuario');
  mostrarNotificacaoToast(`👤 Perfil ativo: ${icone} ${nome}`);
}

function adicionarNovoUsuarioPerfil() {
  if (!ehUsuarioAdmin()) {
    mostrarNotificacaoToast("🔒 Apenas o Administrador (Irandy) pode cadastrar usuários.");
    return;
  }
  const inputNome = document.getElementById('input-novo-usuario-nome');
  const inputPapel = document.getElementById('input-novo-usuario-papel');
  const inputCelular = document.getElementById('input-novo-usuario-celular');
  const inputEmail = document.getElementById('input-novo-usuario-email');
  const selectIcone = document.getElementById('input-novo-usuario-icone');

  const nome = inputNome ? inputNome.value.trim() : '';
  if (!nome) {
    mostrarNotificacaoToast("⚠️ Digite um nome para o novo usuário.");
    if (inputNome) inputNome.focus();
    return;
  }

  const existente = (AppState.usuarios || []).find(u => u.nome.toLowerCase().trim() === nome.toLowerCase().trim());
  if (existente) {
    mostrarNotificacaoToast(`⚠️ Já existe um usuário com o nome "${nome}".`);
    return;
  }

  const papel = (inputPapel && inputPapel.value.trim()) ? inputPapel.value.trim() : 'Família';
  const celular = inputCelular ? inputCelular.value.trim() : '';
  const email = inputEmail ? inputEmail.value.trim().toLowerCase() : '';
  const icone = selectIcone ? selectIcone.value : '👤';

  const novoUsr = {
    id: 'usr_' + Date.now(),
    nome: capitalizar(nome),
    icone: icone,
    papel: papel,
    celular: celular,
    email: email,
    admin: false
  };

  if (!AppState.usuarios) AppState.usuarios = [];
  AppState.usuarios.push(novoUsr);
  salvarUsuariosCadastrados();

  atualizarBadgeUsuarioHeader();
  renderizarGridUsuarios();

  if (inputNome) inputNome.value = '';
  if (inputPapel) inputPapel.value = '';
  if (inputCelular) inputCelular.value = '';
  if (inputEmail) inputEmail.value = '';

  mostrarNotificacaoToast(`✅ Usuário "${novoUsr.nome}" cadastrado com sucesso!`);
}

function iniciarEdicaoUsuario(usrId, ev) {
  if (ev) ev.stopPropagation();
  if (!ehUsuarioAdmin()) return;
  const usr = (AppState.usuarios || []).find(u => u.id === usrId);
  if (!usr) return;

  usuarioEmEdicaoId = usrId;

  const painelEdicao = document.getElementById('painel-edicao-usuario');
  const painelNovo = document.getElementById('painel-novo-usuario');
  const inputNome = document.getElementById('input-edit-usuario-nome');
  const inputPapel = document.getElementById('input-edit-usuario-papel');
  const inputCelular = document.getElementById('input-edit-usuario-celular');
  const inputEmail = document.getElementById('input-edit-usuario-email');
  const selectIcone = document.getElementById('input-edit-usuario-icone');

  if (inputNome) inputNome.value = usr.nome;
  if (inputPapel) inputPapel.value = usr.papel || '';
  if (inputCelular) inputCelular.value = usr.celular || '';
  if (inputEmail) inputEmail.value = usr.email || '';
  if (selectIcone) selectIcone.value = usr.icone || '👤';

  if (painelNovo) painelNovo.style.display = 'none';
  if (painelEdicao) {
    painelEdicao.style.display = 'block';
    if (inputNome) {
      inputNome.focus();
      inputNome.select();
    }
  }
}

function salvarEdicaoUsuario() {
  if (!usuarioEmEdicaoId || !ehUsuarioAdmin()) return;
  const usr = (AppState.usuarios || []).find(u => u.id === usuarioEmEdicaoId);
  if (!usr) return;

  const inputNome = document.getElementById('input-edit-usuario-nome');
  const inputPapel = document.getElementById('input-edit-usuario-papel');
  const inputCelular = document.getElementById('input-edit-usuario-celular');
  const inputEmail = document.getElementById('input-edit-usuario-email');
  const selectIcone = document.getElementById('input-edit-usuario-icone');

  const novoNome = inputNome ? inputNome.value.trim() : '';
  if (!novoNome) {
    mostrarNotificacaoToast("⚠️ O nome não pode ficar vazio.");
    return;
  }

  const nomeAnterior = usr.nome;
  usr.nome = capitalizar(novoNome);
  usr.papel = inputPapel ? inputPapel.value.trim() : usr.papel;
  usr.celular = inputCelular ? inputCelular.value.trim() : (usr.celular || '');
  usr.email = inputEmail ? inputEmail.value.trim().toLowerCase() : (usr.email || '');
  usr.icone = selectIcone ? selectIcone.value : usr.icone;

  salvarUsuariosCadastrados();

  if (AppState.usuarioAtivo.toLowerCase() === nomeAnterior.toLowerCase()) {
    AppState.usuarioAtivo = usr.nome;
    AppState.usuarioIcone = usr.icone;
    localStorage.setItem('usuario_nome_ativo', usr.nome);
    localStorage.setItem('usuario_icone_ativo', usr.icone);
    atualizarBadgeUsuarioHeader();
  }

  cancelarEdicaoUsuario();
  renderizarGridUsuarios();
  mostrarNotificacaoToast(`✅ Perfil atualizado para "${usr.nome}"!`);
}

function cancelarEdicaoUsuario() {
  usuarioEmEdicaoId = null;
  const painelEdicao = document.getElementById('painel-edicao-usuario');
  const painelNovo = document.getElementById('painel-novo-usuario');
  if (painelEdicao) painelEdicao.style.display = 'none';
  if (painelNovo) painelNovo.style.display = ehUsuarioAdmin() ? 'block' : 'none';
}

function removerUsuarioPerfil(usrId, ev) {
  if (ev) ev.stopPropagation();
  if (!ehUsuarioAdmin()) return;
  if (!AppState.usuarios || AppState.usuarios.length <= 1) {
    mostrarNotificacaoToast("⚠️ Mantenha pelo menos um usuário cadastrado.");
    return;
  }

  const usr = AppState.usuarios.find(u => u.id === usrId);
  if (!usr || usr.admin) return;

  if (!confirm(`Deseja realmente excluir o perfil de "${usr.nome}"?`)) return;

  const eraAtivo = (AppState.usuarioAtivo.toLowerCase() === usr.nome.toLowerCase());
  AppState.usuarios = AppState.usuarios.filter(u => u.id !== usrId);
  salvarUsuariosCadastrados();

  if (eraAtivo && AppState.usuarios.length > 0) {
    const proximo = AppState.usuarios[0];
    AppState.usuarioAtivo = proximo.nome;
    AppState.usuarioIcone = proximo.icone;
    localStorage.setItem('usuario_nome_ativo', proximo.nome);
    localStorage.setItem('usuario_icone_ativo', proximo.icone);
    atualizarBadgeUsuarioHeader();
  }

  cancelarEdicaoUsuario();
  renderizarGridUsuarios();
  mostrarNotificacaoToast(`🗑️ Usuário "${usr.nome}" removido.`);
}

let timerToastNuvem = null;
function exibirToastNuvem(mensagem = "Lista atualizada em tempo real!") {
  const toast = document.getElementById('toast-notificacao-nuvem');
  const txt = document.getElementById('toast-nuvem-texto');
  if (!toast) return;
  if (txt) txt.textContent = mensagem;

  toast.style.display = 'flex';
  clearTimeout(timerToastNuvem);
  timerToastNuvem = setTimeout(() => {
    toast.style.display = 'none';
  }, 3500);
}

function atualizarBadgeStatus(status) {
  const btnNuvem = document.getElementById('btn-nuvem-header');
  const dotMobile = document.getElementById('mobile-nuvem-dot');
  if (btnNuvem) {
    if (status.online) {
      btnNuvem.classList.add('online');
      btnNuvem.title = "Nuvem Google: Sincronizado em Tempo Real";
    } else {
      btnNuvem.classList.remove('online');
      btnNuvem.title = status.msg || "Configurar Nuvem / Compartilhar com Esposa";
    }
  }
  if (dotMobile) {
    dotMobile.style.background = status.online ? '#10B981' : '#94A3B8';
  }
}

// Carregar Cotações Reais Raspadas dos Supermercados de Brasília
async function carregarCotacoesRaspadas() {
  try {
    const resp = await fetch('precos_mercados_df.json');
    if (!resp.ok) return;
    const dados = await resp.json();
    if (dados && dados.cotacoes) {
      window.COTACOES_REAIS_DF = dados.cotacoes;
      window.COTACOES_REAIS_META = {
        data: dados.ultima_atualizacao,
        total: dados.total_produtos
      };
      console.log(`[Cotação Real DF] Carregadas cotações atualizadas (${dados.ultima_atualizacao}) com ${dados.total_produtos} itens.`);
      atualizarCardResumo();
      if (AppState.abaAtiva === 'lista') renderizarListaCompras();
      else if (AppState.abaAtiva === 'mercados') renderizarComparadorDF();
    }
  } catch (e) {
    console.log("[Cotação Real DF] Arquivo precos_mercados_df.json em modo estático local.");
  }
}

// Configuração dos Mercados de Brasília (Asa Norte / Asa Sul / SIA / Vicente Pires)
const MERCADOS_DF = {
  atacadao: { id: 'atacadao', nome: 'Atacadão', regiao: 'SIA / DF', emoji: '🟠', logo: 'atacadao', fator: 0.92 },
  assai: { id: 'assai', nome: 'Assaí', regiao: 'SIA / DF', emoji: '🔵', logo: 'assai', fator: 0.93 },
  diaadia: { id: 'diaadia', nome: 'Dia a Dia', regiao: 'SIA / DF', emoji: '🔴', logo: 'diaadia', fator: 0.96 },
  carrefour: { id: 'carrefour', nome: 'Carrefour', regiao: 'Asa Sul / Blvd Norte', emoji: '🟦', logo: 'carrefour', fator: 1.03 },
  bigbox: { id: 'bigbox', nome: 'Big Box', regiao: 'Asa Norte / Asa Sul', emoji: '🟢', logo: 'bigbox', fator: 1.10 },
  dona: { id: 'dona', nome: 'Dona', regiao: 'Asa Norte / Asa Sul / DF', emoji: '🟢', logo: 'dona', fator: 1.08 },
  paodeacucar: { id: 'paodeacucar', nome: 'Pão de Açúcar', regiao: 'Asa Sul / Asa Norte', emoji: '🌿', logo: 'paodeacucar', fator: 1.20 }
};

// Perfis Competitivos do DF por Categoria (Atacadão e Assaí lideram na escala real, Carrefour em higiene e Dia a Dia em ofertas pontuais)
const FATORES_COMPETITIVOS_DF = {
  'Hortifrúti': {
    atacadao: 0.91,   // Atacadão no SIA é fortíssimo no atacado de feira e hortifrúti
    assai: 0.93,
    diaadia: 0.95,
    carrefour: 1.06,
    dona: 1.10,
    bigbox: 1.14,
    paodeacucar: 1.24
  },
  'Carnes e Proteínas': {
    atacadao: 0.90,  // Atacadão lidera em cortes bovinos, frangos no atacado e friboi
    assai: 0.92,     // Assaí muito competitivo em suínos, linguiças e cortes resfriados
    diaadia: 0.95,
    carrefour: 1.06,
    dona: 1.10,
    bigbox: 1.14,
    paodeacucar: 1.22
  },
  'Limpeza': {
    assai: 0.90,     // Assaí é a maior referência do DF em sabão em pó, amaciantes e detergentes
    atacadao: 0.92,
    diaadia: 0.96,
    carrefour: 1.05,
    dona: 1.09,
    bigbox: 1.12,
    paodeacucar: 1.20
  },
  'Básicos e Grãos': {
    atacadao: 0.90,  // Atacadão imbatível no DF em fardos de arroz 5kg, feijão, óleos e farinhas
    assai: 0.92,     // Assaí compete muito perto em massas, cafés e açúcar
    diaadia: 0.95,
    carrefour: 1.05,
    dona: 1.08,
    bigbox: 1.12,
    paodeacucar: 1.20
  },
  'Laticínios e Frios': {
    assai: 0.91,     // Assaí lidera em queijos fatiados, manteigas e achocolatados
    atacadao: 0.92,  // Atacadão muito forte em caixas de leite UHT e ovos
    diaadia: 0.95,
    carrefour: 1.04,
    dona: 1.08,
    bigbox: 1.12,
    paodeacucar: 1.18
  },
  'Higiene': {
    carrefour: 0.91, // Carrefour lidera com frequência ofertas agressivas de higiene e beleza
    assai: 0.92,
    atacadao: 0.93,
    diaadia: 0.96,
    dona: 1.07,
    bigbox: 1.10,
    paodeacucar: 1.16
  },
  'Padaria e Lanches': {
    assai: 0.91,     // Assaí muito forte em biscoitos, torradas e pães de forma
    atacadao: 0.92,
    diaadia: 0.95,
    carrefour: 1.04,
    dona: 1.08,
    bigbox: 1.10,
    paodeacucar: 1.20
  },
  'Bebidas': {
    assai: 0.90,     // Assaí é referência no DF em cervejas, cafés e refrigerantes
    atacadao: 0.92,
    diaadia: 0.95,
    carrefour: 1.02,
    dona: 1.08,
    bigbox: 1.12,
    paodeacucar: 1.18
  },
  'Diversos': {
    atacadao: 0.92,
    assai: 0.93,
    diaadia: 0.96,
    carrefour: 1.04,
    dona: 1.08,
    bigbox: 1.12,
    paodeacucar: 1.20
  }
};

// Variação determinística realista por item para dinamismo autêntico das cotações
function obterFatorCompetitivoMercado(nomeOuId, categoria, redeId) {
  if (!redeId || redeId === 'nenhum' || redeId === 'todos') return 1.0;
  const cat = categoria || 'Diversos';
  const perfilCat = FATORES_COMPETITIVOS_DF[cat] || FATORES_COMPETITIVOS_DF['Diversos'];
  const fatorBase = perfilCat[redeId] || (MERCADOS_DF[redeId] ? MERCADOS_DF[redeId].fator : 1.0);

  // Hash determinístico baseado no nome do produto
  let hash = 0;
  const s = String(nomeOuId || '').toLowerCase().trim();
  for (let i = 0; i < s.length; i++) {
    hash = ((hash << 5) - hash) + s.charCodeAt(i);
    hash |= 0;
  }
  const seed = Math.abs(hash);

  // Variação equilibrada simulando promoções reais de cada supermercado
  let delta = 0;
  if (redeId === 'atacadao') {
    delta = ((seed % 11) - 5) * 0.007; // -0.035 a +0.035
  } else if (redeId === 'assai') {
    delta = (((seed >> 2) % 11) - 5) * 0.007;
  } else if (redeId === 'diaadia') {
    delta = (((seed >> 4) % 11) - 4) * 0.007;
  } else if (redeId === 'carrefour') {
    delta = (((seed >> 3) % 9) - 4) * 0.006;
  } else {
    delta = (((seed >> 5) % 7) - 3) * 0.005;
  }

  return Math.max(0.85, Number((fatorBase + delta).toFixed(3)));
}

// Cotações específicas de produtos para a região de Brasília (DF) com alternância real de vencedores
const COTACOES_DF = {
  'arroz': { atacadao: 22.49, assai: 22.90, diaadia: 23.50, carrefour: 25.90, dona: 26.50, bigbox: 27.50, paodeacucar: 29.50 },
  'arroz_1kg': { atacadao: 5.89, assai: 5.99, diaadia: 6.20, carrefour: 6.90, dona: 7.20, bigbox: 7.50, paodeacucar: 7.90 },
  'arroz_integral': { atacadao: 7.39, assai: 7.59, diaadia: 7.80, carrefour: 8.90, dona: 9.20, bigbox: 9.50, paodeacucar: 10.50 },
  'arroz_parboilizado': { atacadao: 23.90, assai: 24.50, diaadia: 25.20, carrefour: 27.50, dona: 28.50, bigbox: 29.90, paodeacucar: 31.90 },
  'feijao': { atacadao: 6.79, assai: 6.99, diaadia: 7.29, carrefour: 7.90, dona: 8.20, bigbox: 8.50, paodeacucar: 9.29 },
  'feijao_preto': { atacadao: 7.99, assai: 8.19, diaadia: 8.49, carrefour: 9.50, dona: 9.90, bigbox: 10.20, paodeacucar: 11.50 },
  'acucar': { atacadao: 14.79, assai: 14.99, diaadia: 15.20, carrefour: 16.20, dona: 16.50, bigbox: 16.90, paodeacucar: 17.50 },
  'oleo': { atacadao: 5.19, assai: 5.29, diaadia: 5.49, carrefour: 5.97, dona: 6.14, bigbox: 6.32, paodeacucar: 6.73 },
  'cafe': { assai: 16.49, atacadao: 16.89, diaadia: 17.20, carrefour: 18.90, dona: 19.90, bigbox: 20.90, paodeacucar: 21.50 },
  'macarrao': { assai: 3.49, atacadao: 3.59, diaadia: 3.79, carrefour: 4.18, dona: 4.30, bigbox: 4.43, paodeacucar: 4.71 },
  'farinha': { atacadao: 4.69, assai: 4.79, diaadia: 4.95, carrefour: 5.39, dona: 5.49, bigbox: 5.69, paodeacucar: 6.19 },
  'sal': { atacadao: 2.29, assai: 2.39, diaadia: 2.59, carrefour: 2.99, dona: 3.15, bigbox: 3.30, paodeacucar: 3.50 },
  'frango': { atacadao: 16.49, assai: 16.89, diaadia: 17.20, carrefour: 19.90, dona: 21.50, bigbox: 22.50, paodeacucar: 23.90 },
  'carne': { atacadao: 29.90, assai: 30.90, diaadia: 31.90, carrefour: 34.90, dona: 36.90, bigbox: 38.90, paodeacucar: 41.90 },
  'costela': { atacadao: 23.50, assai: 23.90, diaadia: 24.50, carrefour: 27.90, dona: 28.90, bigbox: 29.90, paodeacucar: 31.90 },
  'linguica': { assai: 20.49, atacadao: 20.90, diaadia: 21.50, carrefour: 24.50, dona: 25.90, bigbox: 26.90, paodeacucar: 27.90 },
  'peixe': { atacadao: 29.50, assai: 30.50, diaadia: 31.50, carrefour: 34.90, dona: 36.90, bigbox: 38.90, paodeacucar: 40.90 },
  'leite': { atacadao: 4.19, assai: 4.25, diaadia: 4.39, carrefour: 4.89, dona: 5.19, bigbox: 5.39, paodeacucar: 5.69 },
  'queijo': { assai: 8.29, atacadao: 8.39, diaadia: 8.79, carrefour: 9.50, dona: 10.20, bigbox: 10.80, paodeacucar: 11.50 },
  'ovos': { atacadao: 14.49, assai: 14.79, diaadia: 15.20, carrefour: 16.90, dona: 17.50, bigbox: 17.90, paodeacucar: 19.40 },
  'manteiga': { assai: 9.79, atacadao: 9.99, diaadia: 10.39, carrefour: 11.49, dona: 11.99, bigbox: 12.50, paodeacucar: 13.49 },
  'iogurte': { assai: 7.29, atacadao: 7.49, diaadia: 7.80, carrefour: 9.20, dona: 9.90, bigbox: 10.50, paodeacucar: 11.20 },
  'detergente': { assai: 1.85, atacadao: 1.89, diaadia: 1.99, carrefour: 2.35, dona: 2.49, bigbox: 2.69, paodeacucar: 2.89 },
  'amaciante': { assai: 13.99, atacadao: 14.49, diaadia: 15.19, carrefour: 16.89, dona: 17.50, bigbox: 18.20, paodeacucar: 19.90 },
  'sabao': { assai: 20.49, atacadao: 20.90, diaadia: 21.90, carrefour: 24.50, dona: 25.90, bigbox: 26.90, paodeacucar: 28.90 },
  'sanitaria': { atacadao: 4.29, assai: 4.35, diaadia: 4.69, carrefour: 5.39, dona: 5.69, bigbox: 5.99, paodeacucar: 6.49 },
  'desinfetante': { assai: 7.29, atacadao: 7.49, diaadia: 7.80, carrefour: 9.50, dona: 10.20, bigbox: 10.90, paodeacucar: 11.50 },
  'banana': { atacadao: 4.79, assai: 4.89, diaadia: 5.29, carrefour: 6.49, dona: 6.89, bigbox: 7.20, paodeacucar: 7.90 },
  'tomate': { atacadao: 5.69, assai: 5.89, diaadia: 6.39, carrefour: 7.19, dona: 7.69, bigbox: 8.29, paodeacucar: 8.90 },
  'batata': { atacadao: 4.59, assai: 4.79, diaadia: 5.19, carrefour: 6.19, dona: 6.49, bigbox: 6.89, paodeacucar: 7.49 },
  'cebola': { atacadao: 4.10, assai: 4.25, diaadia: 4.59, carrefour: 5.29, dona: 5.59, bigbox: 5.89, paodeacucar: 6.49 },
  'alho': { atacadao: 23.90, assai: 24.50, diaadia: 25.90, carrefour: 28.90, dona: 30.50, bigbox: 31.90, paodeacucar: 34.90 },
  'papel': { assai: 14.49, atacadao: 14.89, diaadia: 15.79, carrefour: 17.50, dona: 18.50, bigbox: 19.50, paodeacucar: 21.20 },
  'dente': { carrefour: 3.89, assai: 4.19, atacadao: 4.35, diaadia: 4.55, dona: 5.10, bigbox: 5.40, paodeacucar: 5.90 },
  'fiodental': { assai: 8.29, atacadao: 8.49, diaadia: 8.80, carrefour: 10.50, dona: 11.20, bigbox: 11.90, paodeacucar: 12.50 },
  'sabonete': { assai: 1.79, atacadao: 1.85, diaadia: 1.95, carrefour: 2.29, dona: 2.49, bigbox: 2.69, paodeacucar: 2.99 },
  'shampoo': { carrefour: 14.50, assai: 14.90, atacadao: 15.20, diaadia: 15.80, dona: 18.90, bigbox: 19.90, paodeacucar: 21.50 },
  'pao': { assai: 6.79, atacadao: 6.89, diaadia: 7.20, carrefour: 8.50, dona: 8.80, bigbox: 9.20, paodeacucar: 9.90 },
  'biscoito': { assai: 3.49, atacadao: 3.59, diaadia: 3.75, carrefour: 4.50, dona: 4.70, bigbox: 4.90, paodeacucar: 5.20 },
  'achocolatado': { assai: 7.49, atacadao: 7.69, diaadia: 7.99, carrefour: 8.79, dona: 9.29, bigbox: 9.79, paodeacucar: 10.49 },
  'cabelo': { atacadao: 14.50, assai: 14.90, diaadia: 15.10, carrefour: 17.90, dona: 18.90, bigbox: 19.90, paodeacucar: 21.90 },
  'cerveja': { assai: 4.29, atacadao: 4.39, diaadia: 4.55, carrefour: 4.99, dona: 5.29, bigbox: 5.49, paodeacucar: 5.89 },
  'vinho': { atacadao: 31.50, assai: 31.90, diaadia: 33.50, carrefour: 35.90, dona: 39.90, bigbox: 42.90, paodeacucar: 45.90 },
  'pet': { atacadao: 40.90, assai: 41.90, diaadia: 43.90, carrefour: 48.90, dona: 51.90, bigbox: 54.90, paodeacucar: 58.90 },
  'utilidades': { atacadao: 9.50, assai: 9.80, diaadia: 10.00, carrefour: 11.90, dona: 12.80, bigbox: 13.50, paodeacucar: 14.50 }
};

// Catálogo de Marcas Populares e Cotações Específicas em Brasília (DF)
const MARCAS_POPULARES = [
  'Piracanjuba', 'Ninho', 'Leitíssimo', 'Leitissimo', 'Itambé', 'Itambe', 'Molico', 'Parmalat',
  'Tio João', 'Tio Joao', 'Camil', 'Prato Fino', 'Kicaldo', 'Tio Jorge',
  'Pilão', 'Pilao', '3 Corações', '3 Coracoes', 'Melitta', 'L\'Or', 'Caboclo',
  'União', 'Uniao', 'Cristal', 'Soya', 'Liza', 'Gallo', 'Borges',
  'Barilla', 'Adria', 'Dona Benta', 'Renata',
  'Seara', 'Sadia', 'Perdigão', 'Perdigao', 'Friboi', 'Crioulo', 'Catupiry',
  'OMO', 'Brilhante', 'Ariel', 'Ypê', 'Ype', 'Comfort', 'Downy', 'Qboa',
  'Colgate', 'Oral-B', 'Dove', 'Pantene', 'Neve',
  'Nescau', 'Toddy', 'Tody', 'Nestlé', 'Nestle'
];

// Cotações específicas por Marca para Brasília (DF) com disputa autêntica entre redes
const COTACOES_MARCAS_DF = {
  // Achocolatados em Brasília (Assaí vence no Nescau, Dia a Dia vence no Toddy/Tody)
  'achocolatado:nescau': { assai: 7.69, diaadia: 7.99, atacadao: 8.29, carrefour: 8.79, dona: 9.29, bigbox: 9.79, paodeacucar: 10.49 },
  'achocolatado:toddy': { diaadia: 7.59, assai: 7.89, atacadao: 7.99, carrefour: 8.69, dona: 8.99, bigbox: 9.49, paodeacucar: 10.19 },
  'achocolatado:tody': { diaadia: 7.59, assai: 7.89, atacadao: 7.99, carrefour: 8.69, dona: 8.99, bigbox: 9.49, paodeacucar: 10.19 },

  // Leites em Brasília
  'leite:piracanjuba': { diaadia: 4.29, atacadao: 4.39, assai: 4.49, carrefour: 4.89, bigbox: 5.39, dona: 5.19, paodeacucar: 5.69 },
  'leite:leitissimo': { assai: 7.69, atacadao: 7.79, diaadia: 7.95, carrefour: 8.50, bigbox: 9.20, dona: 8.99, paodeacucar: 9.60 },
  'leite:ninho': { carrefour: 5.49, assai: 5.59, atacadao: 5.69, diaadia: 5.75, bigbox: 6.89, dona: 6.50, paodeacucar: 7.20 },
  'leite:itambe': { assai: 4.39, atacadao: 4.49, diaadia: 4.55, carrefour: 4.99, bigbox: 5.49, dona: 5.29, paodeacucar: 5.79 },
  'leite:molico': { assai: 6.09, atacadao: 6.20, diaadia: 6.35, carrefour: 6.89, bigbox: 7.50, dona: 7.20, paodeacucar: 7.89 },

  // Arroz e Feijão em Brasília
  'arroz:tio joao': { atacadao: 28.90, assai: 29.50, diaadia: 29.90, carrefour: 32.90, bigbox: 35.90, dona: 33.90, paodeacucar: 37.90 },
  'arroz:camil': { atacadao: 25.90, assai: 26.50, diaadia: 26.90, carrefour: 28.90, bigbox: 31.20, dona: 29.90, paodeacucar: 32.50 },
  'arroz:cristal': { diaadia: 27.40, atacadao: 27.90, assai: 28.20, carrefour: 29.50, bigbox: 32.90, dona: 31.50, paodeacucar: 34.90 },
  'arroz:prato fino': { atacadao: 31.50, assai: 31.90, diaadia: 32.20, carrefour: 34.50, bigbox: 37.90, dona: 35.90, paodeacucar: 39.90 },

  // Arroz Integral e 1kg por Marca — Brasília DF
  'arroz_integral:camil': { atacadao: 7.50, assai: 7.80, diaadia: 7.90, carrefour: 8.90, bigbox: 9.50, dona: 9.20, paodeacucar: 10.50 },
  'arroz_integral:tio joao': { atacadao: 7.90, assai: 8.20, diaadia: 8.40, carrefour: 9.20, bigbox: 9.90, dona: 9.60, paodeacucar: 10.90 },
  'arroz_integral:cristal': { diaadia: 7.70, atacadao: 7.90, assai: 8.10, carrefour: 8.95, bigbox: 9.40, dona: 9.10, paodeacucar: 10.20 },
  'arroz_1kg:camil': { diaadia: 5.90, atacadao: 6.20, assai: 6.30, carrefour: 6.90, bigbox: 7.50, dona: 7.20, paodeacucar: 7.90 },
  'arroz_1kg:tio joao': { assai: 6.50, diaadia: 6.70, atacadao: 6.80, carrefour: 7.50, bigbox: 8.20, dona: 7.90, paodeacucar: 8.50 },
  'arroz_1kg:prato fino': { atacadao: 7.20, assai: 7.40, diaadia: 7.50, carrefour: 7.99, bigbox: 8.60, dona: 8.30, paodeacucar: 8.90 },
  'feijao:camil': { diaadia: 6.49, atacadao: 6.99, assai: 7.15, carrefour: 7.80, bigbox: 8.40, dona: 7.99, paodeacucar: 8.90 },
  'feijao:kicaldo': { assai: 6.89, diaadia: 7.10, atacadao: 7.20, carrefour: 7.99, bigbox: 8.60, dona: 8.20, paodeacucar: 9.10 },
  'feijao:tio jorge': { atacadao: 6.79, diaadia: 6.95, assai: 7.25, carrefour: 7.90, bigbox: 8.10, dona: 7.80, paodeacucar: 8.50 },

  // Feijão Preto por Marca (15-20% mais caro que carioca — realidade do DF)
  'feijao_preto:camil': { diaadia: 7.99, atacadao: 8.49, assai: 8.69, carrefour: 9.50, bigbox: 10.20, dona: 9.79, paodeacucar: 10.90 },
  'feijao_preto:kicaldo': { assai: 8.39, diaadia: 8.60, atacadao: 8.79, carrefour: 9.69, bigbox: 10.40, dona: 9.99, paodeacucar: 11.20 },
  'feijao_preto:tio jorge': { atacadao: 8.29, diaadia: 8.49, assai: 8.89, carrefour: 9.60, bigbox: 10.10, dona: 9.69, paodeacucar: 10.90 },

  // Creme Dental por Marca — Brasília DF (set/2026)
  'dente:colgate': { carrefour: 3.99, assai: 4.29, atacadao: 4.45, diaadia: 4.55, dona: 5.10, bigbox: 5.40, paodeacucar: 5.90 },
  'dente:oral-b': { carrefour: 6.49, assai: 6.89, atacadao: 7.20, diaadia: 7.39, dona: 8.20, bigbox: 8.50, paodeacucar: 9.90 },
  'dente:sorriso': { carrefour: 3.49, assai: 3.79, atacadao: 3.99, diaadia: 4.10, dona: 4.60, bigbox: 4.90, paodeacucar: 5.50 },
  'dente:close up': { carrefour: 3.79, assai: 4.09, atacadao: 4.29, diaadia: 4.39, dona: 4.90, bigbox: 5.20, paodeacucar: 5.70 },
  'dente:sensodyne': { carrefour: 14.90, assai: 15.50, atacadao: 15.90, diaadia: 16.20, dona: 17.90, bigbox: 18.50, paodeacucar: 19.90 },

  // Açúcar e Óleo
  'acucar:cristal': { atacadao: 14.90, diaadia: 15.10, assai: 15.20, carrefour: 16.20, bigbox: 16.90, dona: 16.50, paodeacucar: 17.50 },
  'acucar:caravelas': { assai: 15.10, diaadia: 15.30, atacadao: 15.40, carrefour: 15.80, bigbox: 16.50, dona: 16.20, paodeacucar: 17.20 },
  'acucar:uniao': { assai: 15.90, atacadao: 16.20, diaadia: 16.40, carrefour: 17.20, bigbox: 17.90, dona: 17.50, paodeacucar: 18.50 },
  'oleo:soya': { atacadao: 5.29, assai: 5.42, diaadia: 5.49, carrefour: 5.97, bigbox: 6.50, dona: 6.30, paodeacucar: 6.80 },
  'oleo:liza': { assai: 5.85, atacadao: 5.90, diaadia: 5.99, carrefour: 6.30, bigbox: 6.70, dona: 6.50, paodeacucar: 6.99 },
  'oleo:salada': { assai: 5.89, atacadao: 5.95, diaadia: 6.10, carrefour: 6.40, bigbox: 6.60, dona: 6.45, paodeacucar: 6.95 },

  // Cafés em Brasília
  'cafe:pilao': { assai: 16.89, diaadia: 17.20, atacadao: 17.40, carrefour: 18.90, bigbox: 20.90, dona: 19.90, paodeacucar: 21.90 },
  'cafe:3 coracoes': { assai: 16.49, diaadia: 16.79, atacadao: 16.90, carrefour: 18.50, bigbox: 19.90, dona: 19.20, paodeacucar: 20.90 },
  'cafe:melitta': { assai: 17.49, diaadia: 17.80, atacadao: 17.90, carrefour: 19.50, bigbox: 21.50, dona: 20.50, paodeacucar: 22.50 },
  'cafe:l\'or': { assai: 21.49, atacadao: 21.90, diaadia: 22.50, carrefour: 24.90, bigbox: 27.90, dona: 26.50, paodeacucar: 28.90 },

  // Macarrão e Farinha
  'macarrao:adria': { assai: 3.59, diaadia: 3.79, atacadao: 3.99, carrefour: 4.35, bigbox: 4.75, dona: 4.49, paodeacucar: 5.10 },
  'macarrao:renata': { assai: 3.89, diaadia: 4.05, atacadao: 4.10, carrefour: 4.50, bigbox: 4.90, dona: 4.70, paodeacucar: 5.20 },
  'macarrao:barilla': { assai: 5.49, atacadao: 5.60, diaadia: 5.75, carrefour: 5.89, bigbox: 6.50, dona: 6.20, paodeacucar: 6.90 },
  'farinha:dona benta': { assai: 5.25, atacadao: 5.40, diaadia: 5.45, carrefour: 5.80, bigbox: 6.20, dona: 5.95, paodeacucar: 6.50 },
  'farinha:sol': { diaadia: 4.89, atacadao: 4.99, assai: 5.10, carrefour: 5.49, bigbox: 5.69, dona: 5.39, paodeacucar: 5.99 },
  'farinha:primor': { atacadao: 4.69, diaadia: 4.79, assai: 4.85, carrefour: 5.19, bigbox: 5.39, dona: 5.20, paodeacucar: 5.79 },

  // Carnes e Frios
  'frango:seara': { diaadia: 16.90, atacadao: 17.90, assai: 18.20, carrefour: 19.50, bigbox: 20.90, dona: 19.90, paodeacucar: 22.50 },
  'frango:sadia': { diaadia: 17.40, atacadao: 18.20, assai: 18.50, carrefour: 19.80, bigbox: 21.20, dona: 20.40, paodeacucar: 22.90 },
  'carne:friboi': { atacadao: 30.90, diaadia: 31.50, assai: 32.50, carrefour: 34.90, bigbox: 36.90, dona: 35.50, paodeacucar: 39.90 },
  'carne:maturatta': { diaadia: 33.50, atacadao: 33.90, assai: 34.50, carrefour: 36.90, bigbox: 38.90, dona: 37.50, paodeacucar: 41.90 },
  'queijo:piracanjuba': { diaadia: 8.40, assai: 8.50, atacadao: 8.70, carrefour: 9.50, bigbox: 10.20, dona: 9.80, paodeacucar: 10.90 },
  'manteiga:itambe': { diaadia: 9.89, assai: 10.29, atacadao: 10.40, carrefour: 11.50, bigbox: 12.20, dona: 11.80, paodeacucar: 12.90 },

  // Limpeza em Brasília (Assaí lidera limpeza e lavanderia)
  'sabao:omo': { assai: 20.90, diaadia: 22.50, atacadao: 22.90, carrefour: 24.90, bigbox: 27.90, dona: 26.50, paodeacucar: 29.50 },
  'sabao:brilhante': { assai: 16.90, diaadia: 17.50, atacadao: 17.90, carrefour: 19.50, bigbox: 21.90, dona: 20.90, paodeacucar: 23.50 },
  'sabao:ariel': { assai: 21.90, atacadao: 23.50, diaadia: 23.20, carrefour: 25.90, bigbox: 28.90, dona: 27.50, paodeacucar: 30.50 },
  'amaciante:comfort': { assai: 14.80, diaadia: 15.50, atacadao: 15.90, carrefour: 17.50, bigbox: 19.50, dona: 18.50, paodeacucar: 20.50 },
  'amaciante:downy': { assai: 16.89, diaadia: 17.50, atacadao: 17.90, carrefour: 19.50, bigbox: 22.50, dona: 21.50, paodeacucar: 24.50 },
  'amaciante:ype': { assai: 11.20, diaadia: 11.70, atacadao: 11.90, carrefour: 13.50, bigbox: 14.90, dona: 14.20, paodeacucar: 15.90 },
  'detergente:ype': { assai: 1.89, diaadia: 1.99, atacadao: 2.09, carrefour: 2.35, bigbox: 2.69, dona: 2.49, paodeacucar: 2.89 },
  'detergente:minuano': { assai: 1.79, diaadia: 1.89, atacadao: 1.95, carrefour: 2.25, bigbox: 2.55, dona: 2.39, paodeacucar: 2.75 },
  'detergente:limpol': { assai: 1.85, diaadia: 1.95, atacadao: 2.05, carrefour: 2.30, bigbox: 2.60, dona: 2.45, paodeacucar: 2.80 }
};

function detectarMarca(texto) {
  if (!texto) return null;
  const t = texto.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  for (let marca of MARCAS_POPULARES) {
    const m = marca.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
    const regex = new RegExp(`(^|\\s)${m}(\\s|$)`, 'i');
    if (regex.test(t)) {
      if (m.includes('toddy') || m.includes('tody')) return 'Toddy';
      if (m.includes('nescau')) return 'Nescau';
      if (m.includes('nestle')) return 'Nestlé';
      if (m.includes('leitissimo')) return 'Leitíssimo';
      if (m.includes('piracanjuba')) return 'Piracanjuba';
      if (m.includes('ninho')) return 'Ninho';
      if (m.includes('itambe')) return 'Itambé';
      if (m.includes('tio joao')) return 'Tio João';
      if (m.includes('pilao')) return 'Pilão';
      if (m.includes('3 coracoes')) return '3 Corações';
      if (m.includes('omo')) return 'OMO';
      return marca;
    }
  }
  return null;
}

// Verifica se o texto do produto realmente corresponde ao item cotado no DF
function itemCorrespondeCotacaoDF(nome, chaveIcone) {
  if (!nome) return false;
  const n = nome.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  
  // Itens incomuns, exóticos ou desconhecidos que NÃO devem receber cotações genéricas
  if (n.includes('jia') || n.includes(' rã') || n.includes('jacare') || n.includes('avestruz') || n.includes('exotic') || n.includes('puta')) {
    return false;
  }

  // Verifica se o item bate com o catálogo padrão da despensa
  const doCatalogo = AppState.catalogo.find(c => 
    c.nome.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").includes(n) || 
    n.includes(c.nome.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, ""))
  );
  if (doCatalogo) return true;

  const termosValidos = {
    'arroz': ['arroz 5kg', 'arroz branco', 'arroz agulhinha'],
    'arroz_1kg': ['arroz arboreo', 'arroz jasmim', 'arroz 1kg'],
    'arroz_integral': ['arroz integral', 'arroz 7 graos', 'arroz preto', 'arroz vermelho'],
    'arroz_parboilizado': ['arroz parboilizado'],
    'feijao': ['feijao carioca', 'feijao fradinho', 'feijao branco', 'feijao verde', 'feijao'],
    'feijao_preto': ['feijao preto', 'feijao vermelho', 'feijao rajado'],
    'acucar': ['acucar'],
    'oleo': ['oleo', 'soya', 'liza', 'azeite'],
    'cafe': ['cafe', 'pilao', 'melitta'],
    'macarrao': ['macarrao', 'espaguete', 'parafuso'],
    'farinha': ['farinha', 'trigo', 'fuba'],
    'sal': ['sal '],
    'frango': ['frango', 'peito de frango', 'coxa', 'sobrecoxa', 'sassami', 'asinha', 'drumet', 'passarinho', 'coracao de frango', 'moela'],
    'carne': ['contra-file', 'contrafile', 'alcatra', 'picanha', 'patinho', 'acem', 'musculo', 'fraldinha', 'maminha', 'cupim', 'lagarto', 'carne moida', 'bife'],
    'costela': ['costela'],
    'linguica': ['calabresa', 'linguica'],
    'peixe': ['tilapia', 'peixe'],
    'leite': ['leite'],
    'queijo': ['mussarela', 'queijo'],
    'ovos': ['ovo'],
    'manteiga': ['manteiga', 'requeijao'],
    'iogurte': ['iogurte'],
    'detergente': ['detergente'],
    'amaciante': ['amaciante'],
    'sabao': ['sabao', 'omo', 'brilhante', 'ariel'],
    'sanitaria': ['sanitaria', 'qboa', 'cloro'],
    'desinfetante': ['desinfetante'],
    'banana': ['banana'],
    'tomate': ['tomate', 'extrato de tomate'],
    'batata': ['batata'],
    'cebola': ['cebola'],
    'alho': ['alho'],
    'legumes': ['cenoura', 'beterraba', 'chuchu', 'abobrinha', 'berinjela', 'pepino', 'quiabo', 'mandioca', 'vagem'],
    'folhas': ['alface', 'couve', 'espinafre', 'rucula', 'cheiro verde'],
    'fruta': ['maca', 'mamao', 'laranja', 'limao', 'abacaxi', 'melancia', 'melao', 'uva', 'morango', 'abacate', 'manga', 'maracuja'],
    'papel': ['papel higienico', 'papel '],
    'dente': ['creme dental', 'pasta de dente', 'escova dental', 'cotonete', 'enxaguante'],
    'fiodental': ['fio dental'],
    'sabonete': ['sabonete', 'desodorante'],
    'shampoo': ['shampoo', 'condicionador'],
    'pao': ['pao de forma', 'pao frances', 'pao de queijo'],
    'biscoito': ['biscoito', 'bolacha', 'torrada'],
    'achocolatado': ['achocolatado', 'toddy', 'tody', 'nescau', 'chocolate', 'cacau', 'nesquik', 'chocolatado'],
    'cabelo': ['escova de cabelo', 'pente', 'escova raquete', 'escova termica', 'presilha', 'elastico'],
    'cerveja': ['cerveja', 'chopp', 'heineken', 'spaten', 'amstel', 'stella', 'corona', 'budweiser'],
    'vinho': ['vinho', 'espumante', 'whisky', 'vodka', 'gin', 'cachaca', 'licor'],
    'pet': ['racao', 'petisco', 'whiskas', 'pedigree', 'areia sanitaria', 'tapete higienico'],
    'utilidades': ['lampada', 'pilha', 'fosforo', 'isqueiro', 'carvao', 'vela', 'papel aluminio']
  };

  const lista = termosValidos[chaveIcone];
  if (!lista) return false;
  return lista.some(termo => n.includes(termo));
}

// Função para calcular o preço de um item num mercado específico de Brasília
function obterPrecoEstimadoMercado(item, redeId) {
  if (!redeId || redeId === 'nenhum' || redeId === 'todos') {
    const pProprio = Number(item.preco || item.ultimoPreco || item.precoReferencia || item.precoMedioDF || 0);
    if (pProprio > 0) return pProprio;
    const padrao = CATALOGO_PADRAO_EXPANDIDO.find(p => 
      p.id === item.id || 
      p.id === item.catalogoId || 
      p.nome.toLowerCase().trim() === (item.nome || '').toLowerCase().trim()
    );
    if (padrao && padrao.precoMedioDF > 0) return Number(padrao.precoMedioDF);
    return 0;
  }

  // 0. Preço personalizado gravado no item para essa rede ou raspagem em tempo real
  if (item.precosMercados && item.precosMercados[redeId] && Number(item.precosMercados[redeId]) > 0) {
    return Number(item.precosMercados[redeId]);
  }
  if (window.COTACOES_REAIS_DF && redeId && redeId !== 'todos') {
    const nomeNorm = (item.nome || '').toLowerCase().trim();
    const chaveIcone = item.icone || detectarChaveIcone(item.nome);
    const entradaReal = window.COTACOES_REAIS_DF[nomeNorm] || window.COTACOES_REAIS_DF[chaveIcone];
    if (entradaReal && entradaReal[redeId] && Number(entradaReal[redeId]) > 0) {
      return Number(entradaReal[redeId]);
    }
  }

  const chaveIcone = item.icone || detectarChaveIcone(item.nome);
  const marca = item.marca || detectarMarca(item.nome);

  // 1. Prioridade: Cotação específica da Marca no DF
  if (marca) {
    const marcaNorm = marca.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
    const chaveComposta = `${chaveIcone}:${marcaNorm}`;
    if (COTACOES_MARCAS_DF[chaveComposta]) {
      if (COTACOES_MARCAS_DF[chaveComposta][redeId]) {
        return COTACOES_MARCAS_DF[chaveComposta][redeId];
      }
      const refBaseMarca = COTACOES_MARCAS_DF[chaveComposta].atacadao || COTACOES_MARCAS_DF[chaveComposta].assai || COTACOES_MARCAS_DF[chaveComposta].diaadia || COTACOES_MARCAS_DF[chaveComposta].carrefour;
      if (refBaseMarca) {
        const cat = item.categoria || deduzirCategoria(item.nome);
        const fator = obterFatorCompetitivoMercado(item.nome || item.id, cat, redeId);
        return Number((refBaseMarca * fator).toFixed(2));
      }
    }
  }

  // 2. Preço específico do item no Catálogo Oficial de Brasília (ex: Melancia, Chuchu, Picanha)
  let precoBase = 0;
  let padrao = CATALOGO_PADRAO_EXPANDIDO.find(p => 
    p.id === item.id || 
    p.id === item.catalogoId || 
    p.nome.toLowerCase().trim() === (item.nome || '').toLowerCase().trim()
  );

  if (!padrao && item.nome) {
    const n = item.nome.toLowerCase().trim();
    padrao = CATALOGO_PADRAO_EXPANDIDO.find(p => {
      const pNome = p.nome.toLowerCase();
      return pNome.includes(n) || n.includes(pNome);
    });
  }

  if (padrao && padrao.precoMedioDF > 0) {
    precoBase = padrao.precoMedioDF;
  } else {
    const catItem = AppState.catalogo.find(c => 
      c.nome.toLowerCase().trim() === (item.nome || '').toLowerCase().trim() ||
      String(c.id) === String(item.id) ||
      String(c.id) === String(item.catalogoId) ||
      (item.nome && (c.nome.toLowerCase().includes(item.nome.toLowerCase().trim()) || item.nome.toLowerCase().trim().includes(c.nome.toLowerCase())))
    );

    if (catItem && catItem.precoMedioDF > 0) {
      precoBase = Number(catItem.precoMedioDF);
    } else if (item.precoReferencia && Number(item.precoReferencia) > 0) {
      precoBase = Number(item.precoReferencia);
    } else if (catItem && catItem.ultimoPreco && Number(catItem.ultimoPreco) > 0) {
      precoBase = Number(catItem.ultimoPreco);
    } else if (item.ultimoPreco && Number(item.ultimoPreco) > 0) {
      precoBase = Number(item.ultimoPreco);
    } else if (item.preco && Number(item.preco) > 0) {
      precoBase = Number(item.preco);
      item.precoReferencia = precoBase;
    } else if (catItem && catItem.preco && Number(catItem.preco) > 0) {
      precoBase = Number(catItem.preco);
    }
  }

  if (precoBase > 0) {
    const cat = padrao ? padrao.categoria : (item.categoria || deduzirCategoria(item.nome));
    const fator = obterFatorCompetitivoMercado(item.nome || item.id, cat, redeId);
    return Number((precoBase * fator).toFixed(2));
  }

  // 3. Cotação geral do produto por termo de busca no DF se não tem preço no catálogo
  if (itemCorrespondeCotacaoDF(item.nome, chaveIcone)) {
    if (COTACOES_DF[chaveIcone]) {
      if (COTACOES_DF[chaveIcone][redeId]) {
        return COTACOES_DF[chaveIcone][redeId];
      }
      const refBase = COTACOES_DF[chaveIcone].atacadao || COTACOES_DF[chaveIcone].diaadia || COTACOES_DF[chaveIcone].assai || COTACOES_DF[chaveIcone].carrefour;
      if (refBase) {
        const cat = item.categoria || deduzirCategoria(item.nome);
        const fator = obterFatorCompetitivoMercado(item.nome || item.id, cat, redeId);
        return Number((refBase * fator).toFixed(2));
      }
    }
  }

  // 4. Fallback Inteligente: Garante que NENHUM item fique com preço zerado (R$ --)
  // Deduz uma estimativa razoável de acordo com a categoria estimada do item no DF
  const categoria = item.categoria || deduzirCategoria(item.nome);
  const baselinesCategoria = {
    'Hortifrúti': 6.50,
    'Carnes e Proteínas': 32.90,
    'Laticínios e Frios': 9.90,
    'Limpeza': 8.90,
    'Higiene': 9.50,
    'Padaria e Lanches': 6.90,
    'Básicos e Grãos': 8.50,
    'Diversos': 7.90
  };
  const precoBaseFallback = (item.preco && Number(item.preco) > 0) 
    ? Number(item.preco) 
    : (baselinesCategoria[categoria] || 8.50);
  const fatorFallback = obterFatorCompetitivoMercado(item.nome || item.id, categoria, redeId);
  return Number((precoBaseFallback * fatorFallback).toFixed(2));
}

// ========================================================
// CONTROLE DA SLIDE BAR LATERAL À ESQUERDA (SIDEBAR)
// ========================================================
function alternarSidebar(abrir) {
  const sidebar = document.getElementById('sidebar-esquerda');
  const overlay = document.getElementById('sidebar-overlay');
  const btnMobileSidebar = document.getElementById('mobile-nav-btn-sidebar');
  if (!sidebar) return;

  const estaAberta = sidebar.classList.contains('aberta');
  const deveAbrir = (abrir !== undefined) ? !!abrir : !estaAberta;

  if (deveAbrir) {
    sidebar.classList.add('aberta');
    if (overlay) overlay.classList.add('aberta');
    if (btnMobileSidebar) btnMobileSidebar.classList.add('ativo');
    document.body.style.overflow = (window.innerWidth <= 820) ? 'hidden' : '';
  } else {
    sidebar.classList.remove('aberta');
    if (overlay) overlay.classList.remove('aberta');
    if (btnMobileSidebar) btnMobileSidebar.classList.remove('ativo');
    document.body.style.overflow = '';
  }
}

// Fecha a sidebar ao pressionar Escape
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    alternarSidebar(false);
  }
});

// Formatação Numérica Padrão Brasileiro com Separador de Milhar (ex: 2.014,62 / R$ 2.014,62)
function formatarMoeda(valor, comPrefixo = null) {
  const num = Number(valor) || 0;
  const formatado = num.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  const usarPrefixo = (comPrefixo !== null) ? comPrefixo : (typeof AppState !== 'undefined' && AppState.exibirCifrao === true);
  return usarPrefixo ? `R$ ${formatado}` : formatado;
}

// Atualiza o Card de Economia na Sidebar com o Campeão Real (Movido para cá)
function atualizarCardEconomiaSidebar(campeaoId, totais, economia) {
  const elConteudo = document.getElementById('sidebar-eco-conteudo');
  if (!elConteudo) return;

  if (AppState.listaAtiva.length === 0) {
    elConteudo.innerHTML = `
      <div class="sidebar-eco-msg" style="color: var(--text-muted); font-size: 0.8rem; line-height: 1.4;">
        Adicione itens à lista para cotar o mercado mais barato do DF.
      </div>
    `;
    return;
  }

  if (!totais || !campeaoId) {
    const chavesRedes = Object.keys(MERCADOS_DF);
    totais = {};
    chavesRedes.forEach(r => { totais[r] = 0; });
    AppState.listaAtiva.forEach(item => {
      const qtde = item.qtde || 1;
      chavesRedes.forEach(r => {
        totais[r] += qtde * obterPrecoEstimadoMercado(item, r);
      });
    });
    const redesOrdenadas = [...chavesRedes].sort((a, b) => totais[a] - totais[b]);
    campeaoId = redesOrdenadas[0];
    const maisCaroId = redesOrdenadas[redesOrdenadas.length - 1];
    economia = (totais[maisCaroId] || 0) - (totais[campeaoId] || 0);
  }

  if (!campeaoId || !totais || !MERCADOS_DF[campeaoId]) return;

  const infoCampeao = MERCADOS_DF[campeaoId];
  const totalCampeaoTxt = formatarMoeda(totais[campeaoId] || 0);
  const economiaTxt = (economia > 0) ? formatarMoeda(economia) : formatarMoeda(0);
  const logo = (typeof obterLogoMercado === 'function' && obterLogoMercado(campeaoId)) || `logos/${campeaoId}.png`;

  elConteudo.innerHTML = `
    <div class="sidebar-eco-linha-mercado-total">
      <div class="sidebar-eco-mercado-info">
        <img src="${logo}" class="sidebar-eco-logo" 
             onerror="this.outerHTML='<span style=\\'font-size:1.1rem;\\'>${infoCampeao.emoji}</span>'" alt="${infoCampeao.nome}">
        <span class="sidebar-eco-mercado-titulo">${infoCampeao.nome}</span>
      </div>
      <span class="sidebar-eco-divisor">|</span>
      <div class="sidebar-eco-total-bloco">
        Total <strong class="sidebar-eco-total-valor">${totalCampeaoTxt}</strong>
      </div>
    </div>
    ${economia > 0 ? `
      <div class="sidebar-eco-poupanca">
        <span class="sidebar-eco-poupanca-label">Sua economia será:</span>
        <strong class="sidebar-eco-poupanca-valor">${economiaTxt}</strong>
      </div>
    ` : ''}
  `;
}

// Garante que APENAS 1 botão de navegação fique selecionado por vez (se selecionou um, desmarca todos os outros!)
function marcarBotaoNavegacaoExclusivo(alvo) {
  document.querySelectorAll('.mobile-nav-btn, .sidebar-nav-item, .nav-item').forEach(b => {
    b.classList.remove('ativo');
  });

  if (alvo === 'compra-rapida') {
    const btnMobile = document.getElementById('mobile-nav-btn-presets');
    if (btnMobile) btnMobile.classList.add('ativo');
    const btnSidebar = document.getElementById('btn-nav-compra-rapida');
    if (btnSidebar) btnSidebar.classList.add('ativo');
    return;
  }

  if (alvo === 'config') {
    const btnConfig = document.getElementById('mobile-nav-btn-config');
    if (btnConfig) btnConfig.classList.add('ativo');
    const abaAtual = (typeof AppState !== 'undefined' && AppState.abaAtiva) ? AppState.abaAtiva : 'lista';
    document.querySelectorAll(`.sidebar-nav-item[data-aba="${abaAtual}"]`).forEach(b => b.classList.add('ativo'));
    return;
  }

  const aba = alvo || ((typeof AppState !== 'undefined' && AppState.abaAtiva) ? AppState.abaAtiva : 'lista');
  document.querySelectorAll(`.mobile-nav-btn[data-aba="${aba}"], .sidebar-nav-item[data-aba="${aba}"], .nav-item[data-aba="${aba}"]`).forEach(b => {
    b.classList.add('ativo');
  });
}

// Navegação de Abas Unificada (Sidebar + Menus) com Cortinas Identadas
function alternarAbaApp(aba, isUserClick = true) {
  if (!aba) return;

  if (isUserClick) {
    if (typeof fecharModalCompraRapida === 'function') {
      const modalCR = document.getElementById('modal-compra-rapida');
      if (modalCR && modalCR.style.display !== 'none' && modalCR.style.display !== '') {
        fecharModalCompraRapida();
      }
    }
    const modalCfg = document.getElementById('modal-opcoes-header');
    if (modalCfg && modalCfg.style.display !== 'none' && modalCfg.style.display !== '') {
      fecharModal('modal-opcoes-header');
    }
  }

  const abaAnterior = AppState.abaAtiva;
  AppState.abaAtiva = aba;
  try {
    localStorage.setItem('app_aba_ativa', aba);
  } catch (e) {
    console.warn('Erro ao salvar aba ativa no localStorage:', e);
  }
  document.documentElement.setAttribute('data-aba-ativa', aba);

  if (typeof cancelarPendenteDesmarcar === 'function') cancelarPendenteDesmarcar();
  if (typeof cancelarDespensaPendenteDesmarcar === 'function') cancelarDespensaPendenteDesmarcar();

  // Sincroniza classes ativas garantindo que apenas 1 botão fique marcado por vez
  const modalCRAtivo = document.getElementById('modal-compra-rapida');
  const modalCfgAtivo = document.getElementById('modal-opcoes-header');
  if (!isUserClick && modalCRAtivo && modalCRAtivo.style.display !== 'none' && modalCRAtivo.style.display !== '') {
    marcarBotaoNavegacaoExclusivo('compra-rapida');
  } else if (!isUserClick && modalCfgAtivo && modalCfgAtivo.style.display !== 'none' && modalCfgAtivo.style.display !== '') {
    marcarBotaoNavegacaoExclusivo('config');
  } else {
    marcarBotaoNavegacaoExclusivo(aba);
  }

  const vLista = document.getElementById('view-lista');
  const vDespensa = document.getElementById('view-despensa');
  const vMercados = document.getElementById('view-mercados');
  const vHistorico = document.getElementById('view-historico');

  if (vLista) vLista.style.display = AppState.abaAtiva === 'lista' ? 'block' : 'none';
  if (vDespensa) vDespensa.style.display = AppState.abaAtiva === 'despensa' ? 'block' : 'none';
  if (vMercados) vMercados.style.display = AppState.abaAtiva === 'mercados' ? 'block' : 'none';
  if (vHistorico) vHistorico.style.display = AppState.abaAtiva === 'historico' ? 'block' : 'none';

  // Submenu de COMPRAR com cortina suave identada
  const subComprar = document.getElementById('sidebar-subopcoes-comprar');
  if (subComprar) {
    if (aba === 'lista') {
      if (abaAnterior === 'lista' && isUserClick) {
        subComprar.classList.toggle('aberto');
      } else {
        subComprar.classList.add('aberto');
      }
    } else {
      subComprar.classList.remove('aberto');
    }
  }

  // Submenu de MONTAR LISTA com cortina suave identada
  const subMontar = document.getElementById('sidebar-subopcoes-montar');
  if (subMontar) {
    if (aba === 'despensa') {
      if (abaAnterior === 'despensa' && isUserClick) {
        subMontar.classList.toggle('aberto');
      } else {
        subMontar.classList.add('aberto');
      }
    } else {
      subMontar.classList.remove('aberto');
    }
  }

  // Submenu de HISTÓRICO com cortina suave identada
  const subHistorico = document.getElementById('sidebar-subopcoes-historico');
  if (subHistorico) {
    if (aba === 'historico') {
      if (abaAnterior === 'historico' && isUserClick) {
        subHistorico.classList.toggle('aberto');
      } else {
        subHistorico.classList.add('aberto');
      }
      // Sincroniza estado ativo nos botões filhos do histórico
      const btnSideHistCompras = document.getElementById('btn-sidebar-hist-compras');
      const btnSideHistItens = document.getElementById('btn-sidebar-hist-itens');
      const btnSideHistMaisComprados = document.getElementById('btn-sidebar-hist-mais-comprados');
      if (btnSideHistCompras) btnSideHistCompras.classList.toggle('ativo', modoExibicaoHistorico === 'compras');
      if (btnSideHistItens) btnSideHistItens.classList.toggle('ativo', modoExibicaoHistorico === 'itens');
      if (btnSideHistMaisComprados) btnSideHistMaisComprados.classList.toggle('ativo', modoExibicaoHistorico === 'mais_comprados');
    } else {
      subHistorico.classList.remove('aberto');
    }
  }

  // Alternar abas do painel superior congelado
  const abasCategorias = document.getElementById('barra-abas-categorias');
  const inputTopo = document.getElementById('input-novo-item');
  const barraMercados = document.querySelector('.barra-mercados-filtro');
  const btnToggleModo = document.getElementById('btn-toggle-modo-mercado');

  // Em Montar Lista e Histórico, retira a linha com supermercados!
  if (barraMercados) {
    barraMercados.style.display = (AppState.abaAtiva === 'despensa' || AppState.abaAtiva === 'historico' || AppState.modoNoMercado) ? 'none' : 'flex';
  }
  if (btnToggleModo) {
    btnToggleModo.style.display = (AppState.abaAtiva === 'lista' || AppState.abaAtiva === 'lista_catalogo') ? 'inline-flex' : 'none';
  }

  const linhaAbasMobile = document.querySelector('.linha-abas-e-total-mobile');
  const elBadgeMobile = document.getElementById('badge-total-geral-mobile');
  const buscaTopoReduzida = document.querySelector('.busca-topo-reduzida');
  const histTopoIntegrado = document.getElementById('historico-topo-integrado');
  document.body.setAttribute('data-aba-ativa', aba);
  document.body.classList.toggle('aba-historico', aba === 'historico');

  const btnMicTopo = document.getElementById('btn-mic-voz');
  if (btnMicTopo) {
    btnMicTopo.style.display = (AppState.abaAtiva === 'historico') ? 'none' : 'inline-flex';
  }
  if (buscaTopoReduzida) {
    buscaTopoReduzida.style.display = (AppState.abaAtiva === 'historico') ? 'none' : 'flex';
  }
  if (histTopoIntegrado) {
    histTopoIntegrado.style.display = (AppState.abaAtiva === 'historico') ? 'flex' : 'none';
  }
  const barraHist = document.getElementById('historico-barra-controles');
  if (barraHist) {
    barraHist.style.display = (AppState.abaAtiva === 'historico') ? 'flex' : 'none';
  }
  if (linhaAbasMobile) {
    linhaAbasMobile.style.display = (AppState.abaAtiva === 'lista' || AppState.abaAtiva === 'despensa') ? 'flex' : 'none';
  }
  if (elBadgeMobile) {
    elBadgeMobile.style.display = (AppState.abaAtiva === 'historico' || AppState.abaAtiva === 'mercados') ? 'none' : '';
  }
  if (abasCategorias) abasCategorias.style.display = (AppState.abaAtiva === 'lista' || AppState.abaAtiva === 'despensa') ? 'flex' : 'none';
  if (typeof atualizarVisualBotaoOrdemAlfabetica === 'function') {
    atualizarVisualBotaoOrdemAlfabetica();
  }
  if (typeof atualizarBotaoDeletarLoteHeader === 'function') {
    atualizarBotaoDeletarLoteHeader();
  }

  // Controles de Aumentar / Reduzir fonte (a A) visíveis nas abas Comprar e Montar Lista
  const ctrlFonteHeader = document.getElementById('controles-fonte-header');
  const exibirCtrlFonte = (AppState.abaAtiva === 'lista' || AppState.abaAtiva === 'despensa');
  if (ctrlFonteHeader) ctrlFonteHeader.style.display = exibirCtrlFonte ? 'inline-flex' : 'none';

  // Perfil do Usuário no Cabeçalho (Oculto no Histórico conforme solicitado)
  const btnPerfilTopo = document.getElementById('btn-perfil-usuario');
  if (btnPerfilTopo) {
    btnPerfilTopo.style.display = (AppState.abaAtiva === 'historico') ? 'none' : 'inline-flex';
  }

  if (inputTopo) {
    inputTopo.placeholder = AppState.abaAtiva === 'despensa' 
      ? 'Pesquisar ou cadastrar em Criar Lista...' 
      : 'Pesquisar ou adicionar à Lista de Compra...';
  }

  // Ao entrar em Lista de Compra ou Mercados, sincroniza e reseta o filtro para ver tudo!
  if (AppState.abaAtiva === 'lista') {
    sincronizarListaAtivaComCatalogo();
    AppState.filtroCategoria = 'todas';
    const abas = document.querySelectorAll('.despensa-aba-tab');
    abas.forEach(b => {
      if (b.getAttribute('data-categoria') === 'todas') b.classList.add('ativa');
      else b.classList.remove('ativa');
    });
  } else if (AppState.abaAtiva === 'mercados') {
    sincronizarListaAtivaComCatalogo();
  }

  renderizarTudo();
  atualizarAlturaPainelCongeladoCSS();
}

// Atualiza a variável CSS --altura-topo-congelado para garantir que os títulos de categoria congelados fiquem perfeitamente alinhados
function atualizarAlturaPainelCongeladoCSS() {
  const painel = document.querySelector('.painel-topo-congelado');
  if (painel) {
    const altura = Math.round(painel.getBoundingClientRect().height || painel.offsetHeight);
    if (altura > 0) {
      document.documentElement.style.setProperty('--altura-topo-congelado', `${altura}px`);
    }
  }
  requestAnimationFrame(() => {
    const p = document.querySelector('.painel-topo-congelado');
    if (p) {
      const h = Math.round(p.getBoundingClientRect().height || p.offsetHeight);
      if (h > 0) {
        document.documentElement.style.setProperty('--altura-topo-congelado', `${h}px`);
      }
    }
  });
}

function configurarNavegacao() {
  const todosBotoesNav = document.querySelectorAll('.nav-item[data-aba], .sidebar-nav-item[data-aba]');
  todosBotoesNav.forEach(btn => {
    btn.onclick = (e) => {
      e.preventDefault();
      const aba = btn.getAttribute('data-aba');
      if (aba) {
        alternarAbaApp(aba, true);
        if (aba === 'lista' && typeof irParaInicioCompraRapida === 'function') {
          irParaInicioCompraRapida();
        }
      }
    };
  });

  const btnCompraRapidaPC = document.getElementById('btn-nav-compra-rapida');
  if (btnCompraRapidaPC) {
    btnCompraRapidaPC.onclick = (e) => {
      e.preventDefault();
      abrirModalCompraRapida();
    };
  }
}

// Alternar mercado de referência para a lista
function selecionarMercadoReferencia(mercadoId) {
  // Se clicar no mercado que já está ativo (exceto 'nenhum'), desmarca para 'nenhum'
  if (AppState.mercadoReferencia === mercadoId && mercadoId !== 'nenhum') {
    mercadoId = 'nenhum';
  }
  if (!mercadoId || mercadoId === 'todos') mercadoId = 'nenhum';
  AppState.mercadoReferencia = mercadoId;
  const chips = document.querySelectorAll('.btn-chip-mercado');
  chips.forEach(chip => {
    if (chip.getAttribute('data-mercado') === mercadoId) {
      chip.classList.add('ativo');
    } else {
      chip.classList.remove('ativo');
    }
  });

  // Se o usuário selecionou uma rede específica (diferente de 'nenhum') e a cotação estava inativa, ativa automaticamente
  if (!AppState.cotacaoAtiva && mercadoId !== 'nenhum') {
    AppState.cotacaoAtiva = true;
    atualizarVisualBotaoCotar();
  }

  salvarEstado(true);
  atualizarCardResumo();

  if (AppState.abaAtiva === 'lista') {
    renderizarListaCompras();
  } else if (AppState.abaAtiva === 'mercados') {
    renderizarComparadorDF();
  } else if (AppState.abaAtiva === 'despensa') {
    renderizarDespensa();
  }

  // Animação visual sutil de confirmação nos campos de preço
  if (AppState.abaAtiva === 'lista' && AppState.cotacaoAtiva) {
    setTimeout(() => {
      const inputsPreco = document.querySelectorAll('.preco-input');
      inputsPreco.forEach(inp => {
        inp.style.transition = 'background-color 0.3s ease, border-color 0.3s ease';
        inp.style.backgroundColor = '#EFF6FF';
        inp.style.borderColor = '#3B82F6';
        setTimeout(() => {
          inp.style.backgroundColor = '';
          inp.style.borderColor = '';
        }, 400);
      });
    }, 20);
  }
}

// =========================================================================
// CABEÇALHO INTELIGENTE DE CATEGORIAS / SETORES
// =========================================================================
function normalizarNomeCategoria(cat) {
  if (!cat) return 'diversos';
  return cat.toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/&/g, 'e')
    .replace(/\s+/g, ' ')
    .trim();
}

function categoriasSaoIguais(cat1, cat2) {
  if (!cat1 || !cat2) return false;
  if (cat1 === cat2) return true;
  const n1 = normalizarNomeCategoria(cat1);
  const n2 = normalizarNomeCategoria(cat2);
  if (n1 === n2) return true;
  // Sinônimos conhecidos: Carnes & Aves / Carnes e Proteínas
  if ((n1.includes('carne') || n1.includes('ave') || n1.includes('proteina')) &&
      (n2.includes('carne') || n2.includes('ave') || n2.includes('proteina'))) {
    return true;
  }
  return false;
}

function atualizarAbasCategoriasInteligente() {
  const containerAbas = document.getElementById('barra-abas-categorias');
  if (!containerAbas) return;

  const abas = containerAbas.querySelectorAll('.despensa-aba-tab:not(.aba-cat-dinamica)');

  // Se NÃO estiver na aba 'lista' (COMPRAR), exibe todas as abas padrão (ex: Criar Lista / Montar Lista)
  if (AppState.abaAtiva !== 'lista') {
    abas.forEach(aba => {
      aba.style.display = '';
    });
    // Remove abas dinâmicas temporárias ao sair da aba Comprar
    containerAbas.querySelectorAll('.aba-cat-dinamica').forEach(el => el.remove());
    return;
  }

  // Na aba COMPRAR: Cabeçalho Inteligente
  // Identifica setores que têm pelo menos 1 item na lista ativa
  const categoriasPresentes = new Set();
  const contagemPorCat = {};
  let totalFav = 0;
  let temFavoritos = false;

  (AppState.listaAtiva || []).filter(item => !item.compraRapida).forEach(item => {
    const cat = item.categoria || 'Diversos';
    categoriasPresentes.add(cat);
    contagemPorCat[cat] = (contagemPorCat[cat] || 0) + 1;

    const ehFav = !!(item.favorito || (AppState.catalogo && AppState.catalogo.find(c => String(c.id) === String(item.id) || String(c.id) === String(item.catalogoId))?.favorito));
    if (ehFav) {
      totalFav++;
      temFavoritos = true;
    }
  });

  // Se o filtro atualmente selecionado não possui itens na lista, reverte suavemente para 'todas'
  if (AppState.filtroCategoria && AppState.filtroCategoria !== 'todas') {
    if (AppState.filtroCategoria === 'favoritos') {
      if (!temFavoritos) {
        AppState.filtroCategoria = 'todas';
        categoriaAtivaDespensa = 'todas';
      }
    } else {
      const existeItensFiltro = Array.from(categoriasPresentes).some(cat => categoriasSaoIguais(cat, AppState.filtroCategoria));
      if (!existeItensFiltro) {
        AppState.filtroCategoria = 'todas';
        categoriaAtivaDespensa = 'todas';
      }
    }
  }

  // Remove qualquer badge de contagem anterior caso exista
  containerAbas.querySelectorAll('.badge-count-cat').forEach(b => b.remove());

  // Atualizar visibilidade das abas estáticas no cabeçalho
  abas.forEach(aba => {
    const catAba = aba.getAttribute('data-categoria');

    if (!catAba || catAba === 'todas') {
      aba.style.display = ''; // "Geral" sempre visível
    } else if (catAba === 'favoritos') {
      aba.style.display = temFavoritos ? '' : 'none';
    } else {
      const temItensNesteSetor = Array.from(categoriasPresentes).some(cat => categoriasSaoIguais(cat, catAba));
      aba.style.display = temItensNesteSetor ? '' : 'none';
    }

    // Sincronizar estado ativo
    if (catAba === (AppState.filtroCategoria || 'todas')) {
      aba.classList.add('ativa');
    } else {
      aba.classList.remove('ativa');
    }
  });

  // Gerenciar categorias customizadas (que não existem nos botões estáticos do HTML)
  containerAbas.querySelectorAll('.aba-cat-dinamica').forEach(btnDin => {
    const catDin = btnDin.getAttribute('data-categoria');
    const aindaExiste = Array.from(categoriasPresentes).some(cat => categoriasSaoIguais(cat, catDin));
    if (!aindaExiste) {
      btnDin.remove();
    }
  });

  categoriasPresentes.forEach(catPresente => {
    const cobertoPorPadrao = Array.from(abas).some(aba => {
      const catAba = aba.getAttribute('data-categoria');
      return catAba && catAba !== 'todas' && catAba !== 'favoritos' && categoriasSaoIguais(catPresente, catAba);
    });

    if (!cobertoPorPadrao && !containerAbas.querySelector(`.aba-cat-dinamica[data-categoria="${catPresente}"]`)) {
      const btn = document.createElement('button');
      btn.className = 'despensa-aba-tab aba-cat-dinamica';
      btn.setAttribute('data-categoria', catPresente);
      btn.onclick = function() { filtrarCategoriaGeral(catPresente, this); };
      btn.innerHTML = `<span class="aba-ico">🏷️</span> ${catPresente}`;
      if (catPresente === AppState.filtroCategoria) btn.classList.add('ativa');
      containerAbas.appendChild(btn);
    }
  });

  if (typeof atualizarAlturaPainelCongeladoCSS === 'function') {
    atualizarAlturaPainelCongeladoCSS();
  }
}

// Renderizar telas
function renderizarTudo() {
  atualizarChipsMercadoUI();
  atualizarAbasCategoriasInteligente();
  if (AppState.abaAtiva === 'lista') {
    renderizarListaCompras();
  } else if (AppState.abaAtiva === 'despensa') {
    renderizarDespensa();
  } else if (AppState.abaAtiva === 'mercados') {
    renderizarComparadorDF();
  } else if (AppState.abaAtiva === 'historico') {
    renderizarHistorico();
  }
  atualizarCardResumo();
  atualizarVisualBotaoCotar();
}

function atualizarChipsMercadoUI() {
  const ref = (AppState.mercadoReferencia && AppState.mercadoReferencia !== 'todos') ? AppState.mercadoReferencia : 'nenhum';
  const chips = document.querySelectorAll('.btn-chip-mercado');
  chips.forEach(chip => {
    if (chip.getAttribute('data-mercado') === ref) {
      chip.classList.add('ativo');
    } else {
      chip.classList.remove('ativo');
    }
  });
}

// Modo de exibição do valor principal no cabeçalho: 'estimado', 'restante', 'carrinho'
let visaoTotalModo = 'estimado';

function alternarVisaoTotal() {
  if (visaoTotalModo === 'estimado') {
    visaoTotalModo = 'restante';
  } else if (visaoTotalModo === 'restante') {
    visaoTotalModo = 'carrinho';
  } else {
    visaoTotalModo = 'estimado';
  }
  atualizarCardResumo();
}

// Atualizar Totais do Carrinho e Estimado com reatividade total
function atualizarCardResumo() {
  const elTotal = document.getElementById('resumo-total-valor');
  const elProgresso = document.getElementById('resumo-progresso-badge');
  const elRotulo = document.getElementById('resumo-total-rotulo');
  const elTagMercado = document.getElementById('resumo-mercado-tag');

  if (!AppState.cotacaoAtiva) {
    if (elRotulo) elRotulo.textContent = 'TOTAL ESTIMADO';
    if (elTagMercado) elTagMercado.classList.remove('visivel');
    if (elTotal) {
      elTotal.textContent = '—';
      elTotal.style.color = 'var(--text-main)';
    }
    if (elProgresso) {
      const comprados = AppState.listaAtiva.filter(i => i.comprado).length;
      elProgresso.textContent = `🛒 ${comprados} de ${AppState.listaAtiva.length} pegos`;
    }
    const elBadgeMobile = document.getElementById('badge-total-geral-mobile');
    if (elBadgeMobile) elBadgeMobile.textContent = '--';
    return;
  }

  let totalGeral = 0;
  let totalCarrinho = 0;
  let totalRestante = 0;
  let totalItens = AppState.listaAtiva.length;
  let itensNoCarrinho = 0;

  let totalCategoria = 0;
  let totalCarrinhoCategoria = 0;
  let itensCategoria = 0;
  let itensNoCarrinhoCat = 0;
  const temFiltroCat = AppState.filtroCategoria && AppState.filtroCategoria !== 'todas';

  const ref = (AppState.mercadoReferencia && AppState.mercadoReferencia !== 'todos') ? AppState.mercadoReferencia : 'nenhum';

  // Atualizar Tag do Mercado Ativo no topo
  if (elTagMercado) {
    if (ref !== 'nenhum' && MERCADOS_DF[ref]) {
      elTagMercado.textContent = MERCADOS_DF[ref].nome;
      elTagMercado.title = `Cotado no ${MERCADOS_DF[ref].nome} (Clique em outro mercado na tabela para alternar)`;
      elTagMercado.classList.add('visivel');
    } else {
      elTagMercado.textContent = 'Melhor Cotação';
      elTagMercado.title = 'Cotado com os melhores preços encontrados no DF';
      elTagMercado.classList.add('visivel');
    }
  }

  // Deduplicação no modo resumido
  const nomesResumidosVistos = new Set();

  AppState.listaAtiva.forEach(item => {
    if (AppState.modoResumido) {
      const nomeRes = typeof obterNomeResumido === 'function' ? obterNomeResumido(item.nome) : item.nome;
      const chaveDedup = nomeRes.toLowerCase().trim();
      if (nomesResumidosVistos.has(chaveDedup)) {
        return; // Pula variedade repetida no modo resumido
      }
      nomesResumidosVistos.add(chaveDedup);
    }

    let precoItem = 0;
    if (ehDispositivoMobile) {
      precoItem = (item.precoRegistradoMercado && Number(item.precoRegistradoMercado) > 0) 
        ? Number(item.precoRegistradoMercado) 
        : 0;
    } else {
      precoItem = (ref !== 'nenhum') ? obterPrecoEstimadoMercado(item, ref) : 0;
      if (!precoItem || precoItem <= 0) {
        precoItem = item.preco || item.ultimoPreco || item.precoReferencia || 0;
      }
      if (!precoItem || precoItem <= 0) {
        const precosValidos = Object.keys(MERCADOS_DF).map(r => obterPrecoEstimadoMercado(item, r)).filter(p => p > 0);
        if (precosValidos.length > 0) precoItem = Math.min(...precosValidos);
      }
    }

    const subtotal = (item.qtde || 1) * precoItem;
    totalGeral += subtotal;

    if (item.comprado) {
      totalCarrinho += subtotal;
      itensNoCarrinho++;
    } else {
      totalRestante += subtotal;
    }

    if (temFiltroCat) {
      const isFav = AppState.filtroCategoria === 'favoritos' && (item.favorito || (AppState.catalogo.find(c => c.id === item.id || c.id === item.catalogoId)?.favorito));
      if (isFav || categoriasSaoIguais(item.categoria, AppState.filtroCategoria)) {
        totalCategoria += subtotal;
        itensCategoria++;
        if (item.comprado) {
          totalCarrinhoCategoria += subtotal;
          itensNoCarrinhoCat++;
        }
      }
    }
  });

  // Atualiza Valor e Rótulo com base na visão selecionada
  if (elTotal && elRotulo) {
    if (visaoTotalModo === 'restante') {
      elRotulo.textContent = 'FALTA PEGAR';
      elTotal.textContent = formatarMoeda(totalRestante);
      elTotal.style.color = '#DC2626';
    } else if (visaoTotalModo === 'carrinho') {
      elRotulo.textContent = 'NO CARRINHO';
      elTotal.textContent = formatarMoeda(totalCarrinho);
      elTotal.style.color = '#059669';
    } else {
      elRotulo.textContent = 'TOTAL ESTIMADO';
      elTotal.textContent = formatarMoeda(totalGeral);
      elTotal.style.color = 'var(--text-main)';
    }
  }

  // Atualiza Subtítulo de Progresso em Tempo Real
  if (elProgresso) {
    if (totalItens === 0) {
      elProgresso.textContent = 'Nenhum item na lista';
    } else if (temFiltroCat) {
      elProgresso.textContent = `📁 ${AppState.filtroCategoria}: ${formatarMoeda(totalCategoria)} (${itensNoCarrinhoCat}/${itensCategoria} pegos) • Geral: ${formatarMoeda(totalGeral)}`;
    } else if (itensNoCarrinho === totalItens) {
      elProgresso.textContent = `🎉 Todos os ${totalItens} itens pegos no carrinho! (${formatarMoeda(totalCarrinho)})`;
    } else if (itensNoCarrinho === 0) {
      elProgresso.textContent = `🛒 0 de ${totalItens} pegos • ${formatarMoeda(totalGeral)} a comprar`;
    } else {
      elProgresso.textContent = `🛒 ${itensNoCarrinho} de ${totalItens} no carrinho (${formatarMoeda(totalCarrinho)}) • Falta ${formatarMoeda(totalRestante)}`;
    }
  }

  // Atualiza Badge do Total Geral no Mobile (Fundo Vermelho Escuro, Letra Branca, SÓ OS NÚMEROS)
  const elBadgeMobile = document.getElementById('badge-total-geral-mobile');
  if (elBadgeMobile) {
    let valorExibicao = totalGeral;
    if (visaoTotalModo === 'restante') {
      valorExibicao = totalRestante;
    } else if (visaoTotalModo === 'carrinho') {
      valorExibicao = totalCarrinho;
    }
    elBadgeMobile.textContent = formatarMoeda(valorExibicao, true);
    elBadgeMobile.title = (visaoTotalModo === 'restante') 
      ? `Falta Pegar: ${formatarMoeda(totalRestante)} (Toque para alternar)`
      : (visaoTotalModo === 'carrinho')
        ? `No Carrinho: ${formatarMoeda(totalCarrinho)} (Toque para alternar)`
        : `Total Geral: ${formatarMoeda(totalGeral)} (Toque para alternar)`;
  }

  if (typeof atualizarContadorSidebarMontar === 'function') {
    atualizarContadorSidebarMontar();
  }
}

// Formata nomes grandes para padrão compacto e reduzido com corte abrupto e inteligente
function formatarNomeExibicaoCompacto(nomeOriginal) {
  if (!nomeOriginal) return '';
  return (typeof obterNomeResumido === 'function') ? obterNomeResumido(nomeOriginal) : nomeOriginal;
}

// Interpretador de Preço Falado em Português (Web Speech API)
// Interpretador Inteligente de Preço Falado em Português (Web Speech API)
const NUMEROS_PT_VOZ = {
  'zero': 0, 'um': 1, 'uma': 1, 'dois': 2, 'duas': 2, 'três': 3, 'tres': 3,
  'quatro': 4, 'cinco': 5, 'seis': 6, 'meia': 6, 'sete': 7, 'oito': 8, 'nove': 9,
  'dez': 10, 'onze': 11, 'doze': 12, 'treze': 13, 'quatorze': 14, 'catorze': 14,
  'quinze': 15, 'dezesseis': 16, 'dezessete': 17, 'dezoito': 18, 'dezenove': 19,
  'vinte': 20, 'trinta': 30, 'quarenta': 40, 'cinquenta': 50, 'sessenta': 60,
  'setenta': 70, 'oitenta': 80, 'noventa': 90,
  'cem': 100, 'cento': 100, 'duzentos': 200, 'duzentas': 200,
  'trezentos': 300, 'trezentas': 300, 'quatrocentos': 400, 'quatrocentas': 400,
  'quinhentos': 500, 'quinhentas': 500, 'seiscentos': 600, 'seiscentas': 600,
  'setecentos': 700, 'setecentas': 700, 'oitocentos': 800, 'oitocentas': 800,
  'novecentos': 900, 'novecentas': 900
};

const CENTENAS_PT_VOZ = new Set(['cem', 'cento', 'duzentos', 'duzentas', 'trezentos', 'trezentas', 'quatrocentos', 'quatrocentas', 'quinhentos', 'quinhentas', 'seiscentos', 'seiscentas', 'setecentos', 'setecentas', 'oitocentos', 'oitocentas', 'novecentos', 'novecentas']);
const DEZENAS_PT_VOZ = new Set(['vinte', 'trinta', 'quarenta', 'cinquenta', 'sessenta', 'setenta', 'oitenta', 'noventa']);
const UNIDADES_PT_VOZ = new Set(['zero', 'um', 'uma', 'dois', 'duas', 'três', 'tres', 'quatro', 'cinco', 'seis', 'meia', 'sete', 'oito', 'nove', 'dez', 'onze', 'doze', 'treze', 'quatorze', 'catorze', 'quinze', 'dezesseis', 'dezessete', 'dezoito', 'dezenove']);

function parseNumeroInteiroPt(tokens) {
  if (!tokens || tokens.length === 0) return null;
  let total = 0;
  let atual = 0;
  for (let i = 0; i < tokens.length; i++) {
    const t = tokens[i];
    if (t === 'e') continue;
    if (t === 'mil') {
      if (atual === 0) atual = 1;
      total += atual * 1000;
      atual = 0;
    } else if (NUMEROS_PT_VOZ[t] !== undefined) {
      atual += NUMEROS_PT_VOZ[t];
    } else if (!isNaN(parseInt(t))) {
      atual += parseInt(t);
    } else {
      return null;
    }
  }
  return total + atual;
}

function interpretarPrecoFalado(texto) {
  if (!texto) return null;
  let t = texto.toLowerCase().trim();

  // Limpeza de ruídos comuns e palavras de apoio no Speech Recognition do Google
  t = t.replace(/^r\$\s*/i, '');
  t = t.replace(/\s*(da tarde|da manhã|da noite|horas?|hrs?)\s*$/i, '');
  t = t.replace(/\b(cinto|sinto)\b/gi, 'cinco');
  t = t.replace(/\b(apenas|só|somente|custa|está|sai por|de|por)\b/gi, '');
  t = t.replace(/\s{2,}/g, ' ').trim();

  // Converte formato de hora que o Google Speech às vezes gera (ex: 3:25 -> 3,25)
  t = t.replace(/(\d{1,4})[:hH](\d{1,2})/g, '$1,$2');

  // Converte padrão brasileiro com ponto de milhar e vírgula: 1.222,00 -> 1222.00
  t = t.replace(/(\d+)\.(\d{3}),(\d{1,2})/g, '$1$2.$3');
  t = t.replace(/(\d+)\.(\d{3})/g, '$1$2');

  // 1. Dígitos diretos com vírgula ou ponto (ex: '3,25', '235,00', '1222,00', '4.35', '0,55', '0.55')
  const matchNumVirgula = t.match(/^(\d+)[,.](\d{1,2})$/);
  if (matchNumVirgula) {
    const inteira = parseInt(matchNumVirgula[1]);
    const centStr = matchNumVirgula[2].length === 1 ? matchNumVirgula[2] + '0' : matchNumVirgula[2];
    return parseFloat(inteira + '.' + centStr);
  }

  // 2. Dígito puro (ex: '235', '1222', '3', '50')
  const matchNumPuro = t.match(/^(\d+)$/);
  if (matchNumPuro) {
    return parseFloat(parseInt(matchNumPuro[1]).toFixed(2));
  }

  // 3. Dígito com 'e' ou 'com' e centavos em dígito (ex: '3 e 25', '235 e 50', '3 com 25', '1 e 10', '1 e 10 centavos')
  const matchDigitoE = t.match(/^(\d+)\s*(?:e|com|vírgula|virgula)\s*(\d{1,2})(?:\s*centavos?)?$/);
  if (matchDigitoE) {
    const inteira = parseInt(matchDigitoE[1]);
    const centStr = matchDigitoE[2].length === 1 ? matchDigitoE[2] + '0' : matchDigitoE[2];
    return parseFloat(inteira + '.' + centStr);
  }

  // 4. Frase contendo 'reais' ou 'real' (ex: 'um real e 10', 'um real e dez', '1 real e 10', 'duzentos e trinta e cinco reais e vinte centavos')
  if (/\b(?:reais|real)\b/.test(t)) {
    const partes = t.split(/\b(?:reais|real)\b/);
    const tokensInt = partes[0].replace(/[^a-zá-ú0-9\s]/g, '').split(/\s+/).filter(Boolean);
    const inteira = parseNumeroInteiroPt(tokensInt) !== null ? parseNumeroInteiroPt(tokensInt) : 0;
    let centavos = 0;
    if (partes[1]) {
      const centTexto = partes[1].replace(/\bcentavos?\b/g, '').replace(/[^a-zá-ú0-9\s]/g, '').trim();
      const tokensCent = centTexto.split(/\s+/).filter(Boolean);
      centavos = parseNumeroInteiroPt(tokensCent) || 0;
    }
    const centStr = centavos < 10 ? '0' + centavos : String(centavos).slice(0, 2);
    return parseFloat(inteira + '.' + centStr);
  }

  // 5. Frase com apenas CENTAVOS (sem a palavra real/reais): ex: 'cinquenta e cinco centavos', '55 centavos', 'dez centavos', '5 centavos'
  if (/\bcentavos?\b/.test(t)) {
    const centTexto = t.replace(/\bcentavos?\b/g, '').replace(/[^a-zá-ú0-9\s]/g, '').trim();

    // Se tiver formato tipo 'um e dez centavos' ou '1 e 10 centavos'
    const matchEDigitos = centTexto.match(/^(\d+)\s*(?:e|com)\s*(\d+)$/);
    if (matchEDigitos) {
      const inteira = parseInt(matchEDigitos[1]);
      const centavos = parseInt(matchEDigitos[2]);
      const centStr = centavos < 10 ? '0' + centavos : String(centavos).slice(0, 2);
      return parseFloat(inteira + '.' + centStr);
    }

    const tokensCentBruto = centTexto.split(/\s+/).filter(Boolean);
    const idxE = tokensCentBruto.indexOf('e');
    if (idxE > 0 && idxE < tokensCentBruto.length - 1) {
      const prev = tokensCentBruto[idxE - 1];
      const next = tokensCentBruto[idxE + 1];
      const ehDezenaComUnidade = DEZENAS_PT_VOZ.has(prev) && UNIDADES_PT_VOZ.has(next);
      if (!ehDezenaComUnidade) {
        const p1 = tokensCentBruto.slice(0, idxE);
        const p2 = tokensCentBruto.slice(idxE + 1);
        const n1 = parseNumeroInteiroPt(p1);
        const n2 = parseNumeroInteiroPt(p2);
        if (n1 !== null && n2 !== null && n2 >= 0 && n2 < 100) {
          const centStr = n2 < 10 ? '0' + n2 : String(n2).slice(0, 2);
          return parseFloat(n1 + '.' + centStr);
        }
      }
    }

    const tokensCent = centTexto.split(/\s+/).filter(Boolean);
    const centavos = parseNumeroInteiroPt(tokensCent);
    if (centavos !== null) {
      if (centavos >= 100) {
        return parseFloat((centavos / 100).toFixed(2));
      }
      const centStr = centavos < 10 ? '0' + centavos : String(centavos).slice(0, 2);
      return parseFloat('0.' + centStr);
    }
  }

  // 6. Frase com conector explícito de centavos: 'com' ou 'vírgula' (ex: 'zero vírgula cinquenta e cinco', '3 vírgula 25')
  if (/\s+(?:com|vírgula|virgula)\s+/.test(t)) {
    const partes = t.split(/\s+(?:com|vírgula|virgula)\s+/);
    const tokensInt = partes[0].replace(/[^a-zá-ú0-9\s]/g, '').split(/\s+/).filter(Boolean);
    const tokensCent = partes[1].replace(/\bcentavos?\b/g, '').replace(/[^a-zá-ú0-9\s]/g, '').split(/\s+/).filter(Boolean);
    const inteira = parseNumeroInteiroPt(tokensInt);
    const centavos = parseNumeroInteiroPt(tokensCent);
    if (inteira !== null && centavos !== null) {
      const centStr = centavos < 10 ? '0' + centavos : String(centavos).slice(0, 2);
      return parseFloat(inteira + '.' + centStr);
    }
  }

  // 7. Tokens por extenso (ex: 'duzentos e trinta e cinco', 'mil duzentos e vinte e dois', 'três e vinte e cinco', 'um e dez', 'quatro e trinta e cinco')
  const tokens = t.replace(/[.,]/g, '').split(/\s+/).filter(Boolean);

  let melhorDivisao = -1;
  for (let i = 0; i < tokens.length; i++) {
    if (tokens[i] === 'e') {
      const prev = tokens[i - 1];
      const next = tokens[i + 1];
      
      const ehDezenaComUnidade = DEZENAS_PT_VOZ.has(prev) && UNIDADES_PT_VOZ.has(next);
      const ehCentenaComDezena = CENTENAS_PT_VOZ.has(prev) && DEZENAS_PT_VOZ.has(next);
      const ehCentenaComUnidade = CENTENAS_PT_VOZ.has(prev) && UNIDADES_PT_VOZ.has(next);
      const ehMilComCentena = prev === 'mil' && CENTENAS_PT_VOZ.has(next);
      const ehMilComDezena = prev === 'mil' && DEZENAS_PT_VOZ.has(next);
      const ehMilComUnidade = prev === 'mil' && UNIDADES_PT_VOZ.has(next);

      if (ehDezenaComUnidade || ehCentenaComDezena || ehCentenaComUnidade || ehMilComCentena || ehMilComDezena || ehMilComUnidade) {
        continue;
      }
      
      melhorDivisao = i;
      break;
    }
  }

  if (melhorDivisao !== -1) {
    const parte1 = tokens.slice(0, melhorDivisao);
    const parte2 = tokens.slice(melhorDivisao + 1);
    const n1 = parseNumeroInteiroPt(parte1);
    const n2 = parseNumeroInteiroPt(parte2);
    if (n1 !== null && n2 !== null && n2 >= 0 && n2 < 100) {
      const centStr = n2 < 10 ? '0' + n2 : String(n2).slice(0, 2);
      return parseFloat(n1 + '.' + centStr);
    }
  }

  // Se não houve quebra de centavos, o texto é um número inteiro completo!
  const nInteiro = parseNumeroInteiroPt(tokens);
  if (nInteiro !== null && nInteiro > 0) {
    return parseFloat(nInteiro.toFixed(2));
  }

  return null;
}

// Inicia escuta de preço por voz para o item
let gravandoPrecoItemId = null;
let recognizerPreco = null;

function ouvirPrecoItem(itemId, btnEl, ev) {
  if (ev) ev.stopPropagation();
  const item = AppState.listaAtiva.find(i => String(i.id) === String(itemId));
  if (!item) return;

  const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SpeechRecognition) {
    mostrarNotificacaoToast("ℹ️ Navegador sem suporte a voz direta. Abrindo edição manual...");
    editarPrecoItemManualmente(itemId);
    return;
  }

  // Se já está ouvindo este mesmo item, cancela
  if (gravandoPrecoItemId === itemId && recognizerPreco) {
    try { recognizerPreco.stop(); } catch(e){}
    gravandoPrecoItemId = null;
    if (btnEl) btnEl.classList.remove('ouvindo');
    return;
  }

  if (recognizerPreco) {
    try { recognizerPreco.abort(); } catch(e){}
  }

  // Ao clicar no mic, zera os valores do item imediatamente
  item.preco = 0;
  item.precoRegistradoMercado = 0;
  if (item.catalogoId) {
    const catItem = AppState.catalogo.find(c => String(c.id) === String(item.catalogoId));
    if (catItem) {
      if (item.compraRapida) {
        catItem.precoRegistradoCR = 0;
      } else {
        catItem.precoRegistradoMercado = 0;
        catItem.preco = 0;
      }
    }
  }

  // Atualiza imediatamente o badge na tela para 0,00 (ou com R$ conforme configuração)
  const badgeEl = document.getElementById(`badge-preco-${itemId}`);
  if (badgeEl) {
    badgeEl.textContent = formatarMoeda(0);
    badgeEl.className = 'badge-preco-real sem-preco';
  }
  salvarEstado(false);
  atualizarCardResumo();

  gravandoPrecoItemId = itemId;
  if (btnEl) btnEl.classList.add('ouvindo');

  try {
    recognizerPreco = new SpeechRecognition();
    recognizerPreco.lang = 'pt-BR';
    recognizerPreco.continuous = false;
    recognizerPreco.interimResults = false;
    recognizerPreco.maxAlternatives = 3;
  } catch (errInst) {
    console.error("Erro ao instanciar SpeechRecognition:", errInst);
    editarPrecoItemManualmente(itemId);
    return;
  }

  recognizerPreco.onresult = (event) => {
    let precoExtraido = null;
    let melhorTexto = '';

    // Avalia todas as hipóteses transcritas para pegar a interpretação correta de preço
    for (let i = 0; i < event.results.length; i++) {
      const res = event.results[i];
      for (let j = 0; j < res.length; j++) {
        const trans = res[j].transcript;
        console.log(`[Voz Preço] Hipótese [${i}][${j}]:`, trans);
        const preco = interpretarPrecoFalado(trans);
        if (preco && preco > 0) {
          precoExtraido = preco;
          melhorTexto = trans;
          break;
        }
      }
      if (precoExtraido) break;
    }

    if (precoExtraido && precoExtraido > 0) {
      console.log(`[Voz Preço] Preço extraído com sucesso: ${precoExtraido} (texto: "${melhorTexto}")`);
      item.preco = precoExtraido;
      item.ultimoPreco = precoExtraido;
      item.precoRegistradoMercado = precoExtraido;
      if (item.catalogoId) {
        const catItem = AppState.catalogo.find(c => String(c.id) === String(item.catalogoId));
        if (catItem) {
          if (item.compraRapida) {
            catItem.precoRegistradoCR = precoExtraido;
          } else {
            catItem.precoRegistradoMercado = precoExtraido;
            catItem.preco = precoExtraido;
          }
        }
      }
      salvarEstado(true);

      // Atualiza in-place no DOM o badge de preço sem toast popup nem recriar a tabela
      const badgeAtualizado = document.getElementById(`badge-preco-${item.id}`);
      if (badgeAtualizado) {
        badgeAtualizado.textContent = formatarMoeda(precoExtraido);
        badgeAtualizado.className = 'badge-preco-real com-preco';
      } else {
        renderizarListaCompras();
      }
      atualizarCardResumo();
      const catAlvo = item.compraRapida ? '⚡ COMPRA RÁPIDA / EMERGENCIAL' : (item.categoria || 'Diversos');
      atualizarBalaoTotalCategoria(catAlvo);
    } else {
      mostrarNotificacaoToast(`⚠️ Não identifiquei o valor falado ("${melhorTexto || 'silêncio'}"). Tente novamente ou clique no valor para digitar.`);
    }

    // Após concluir, mantém verde por 2 segundos e depois volta à cor normal
    if (btnEl) {
      btnEl.classList.remove('ouvindo');
      btnEl.classList.add('mic-concluido-verde');
      setTimeout(() => {
        btnEl.classList.remove('mic-concluido-verde');
        btnEl.blur();
        gravandoPrecoItemId = null;
      }, 2000);
    }
  };

  recognizerPreco.onerror = (e) => {
    console.warn("[Voz Preço] Erro:", e.error);
    if (btnEl) {
      setTimeout(() => {
        btnEl.classList.remove('ouvindo');
        btnEl.classList.remove('mic-concluido-verde');
        btnEl.blur();
        gravandoPrecoItemId = null;
      }, 2000);
    }
    if (e.error === 'not-allowed' || e.error === 'service-not-allowed') {
      mostrarNotificacaoToast("⚠️ Microfone bloqueado no navegador do PC. Abrindo teclado...");
      setTimeout(() => editarPrecoItemManualmente(itemId), 400);
    } else if (e.error === 'audio-capture') {
      mostrarNotificacaoToast("⚠️ Nenhum microfone detectado no PC. Abrindo teclado...");
      setTimeout(() => editarPrecoItemManualmente(itemId), 400);
    } else if (e.error === 'no-speech') {
      mostrarNotificacaoToast("🎙️ Nenhuma fala detectada. Toque no mic verde para tentar de novo.");
    }
  };

  recognizerPreco.onend = () => {
    if (btnEl) {
      setTimeout(() => {
        btnEl.classList.remove('ouvindo');
        btnEl.classList.remove('mic-concluido-verde');
        btnEl.blur();
        gravandoPrecoItemId = null;
      }, 2000);
    }
  };

  try {
    recognizerPreco.start();
  } catch(e) {
    console.error(e);
    editarPrecoItemManualmente(itemId);
  }
}

// Máscara Monetária Automática em Tempo Real (estilo PDV / Caixa Eletrônico)
function formatarMascaraMoeda(val) {
  const digitos = String(val || '').replace(/\D/g, '');
  if (!digitos || parseInt(digitos, 10) === 0) return '';
  const centavos = parseInt(digitos, 10);
  return (centavos / 100).toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

function aoDigitarMascaraPrecoModal(input) {
  if (!input) return;
  const formatado = formatarMascaraMoeda(input.value);
  input.value = formatado;
}

let itemEmEdicaoPrecoId = null;

function editarPrecoItemManualmente(itemId, ev) {
  if (ev) ev.stopPropagation();
  const item = AppState.listaAtiva.find(i => String(i.id) === String(itemId));
  if (!item) return;

  itemEmEdicaoPrecoId = itemId;

  const modal = document.getElementById('modal-editar-preco');
  const tituloEl = document.getElementById('modal-preco-prod-nome');
  const inputEl = document.getElementById('input-modal-preco-valor');

  if (tituloEl) {
    tituloEl.textContent = item.nome;
  }

  const precoAtual = (item.preco && Number(item.preco) > 0) 
    ? Number(item.preco).toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) 
    : '';

  if (inputEl) {
    inputEl.value = precoAtual;
  }

  if (modal) {
    modal.style.display = 'flex';
  }

  setTimeout(() => {
    if (inputEl) {
      inputEl.focus();
      inputEl.select();
    }
  }, 60);
}

function fecharModalEditarPrecoDireto() {
  const modal = document.getElementById('modal-editar-preco');
  if (modal) modal.style.display = 'none';
  itemEmEdicaoPrecoId = null;
}

function fecharModalEditarPreco(event) {
  if (event && event.target && event.target.id === 'modal-editar-preco') {
    fecharModalEditarPrecoDireto();
  }
}

function limparPrecoModal() {
  const inputEl = document.getElementById('input-modal-preco-valor');
  if (inputEl) inputEl.value = '';

  if (!itemEmEdicaoPrecoId) return;
  const item = AppState.listaAtiva.find(i => String(i.id) === String(itemEmEdicaoPrecoId));
  if (item) {
    item.preco = 0;
    item.ultimoPreco = 0;
    item.precoRegistradoMercado = 0;
    if (item.catalogoId) {
      const catItem = AppState.catalogo.find(c => String(c.id) === String(item.catalogoId));
      if (catItem) {
        if (item.compraRapida) {
          catItem.precoRegistradoCR = 0;
        } else {
          catItem.precoRegistradoMercado = 0;
          catItem.preco = 0;
        }
      }
    }
    salvarEstado(true);
    renderizarListaCompras();
    atualizarCardResumo();
  }
  fecharModalEditarPrecoDireto();
}

function confirmarSalvarPrecoModal() {
  if (!itemEmEdicaoPrecoId) return;
  const item = AppState.listaAtiva.find(i => String(i.id) === String(itemEmEdicaoPrecoId));
  if (!item) {
    fecharModalEditarPrecoDireto();
    return;
  }

  const inputEl = document.getElementById('input-modal-preco-valor');
  const valorStr = inputEl ? inputEl.value.trim() : '';

  // Converte os dígitos da máscara em centavos e divide por 100 (ex: 2365 -> 23.65)
  const digitos = valorStr.replace(/\D/g, '');
  const valorFinal = (!digitos || parseInt(digitos, 10) === 0)
    ? 0
    : parseFloat((parseInt(digitos, 10) / 100).toFixed(2));

  item.preco = valorFinal;
  item.ultimoPreco = valorFinal;
  item.precoRegistradoMercado = valorFinal;
  if (item.catalogoId) {
    const catItem = AppState.catalogo.find(c => String(c.id) === String(item.catalogoId));
    if (catItem) {
      if (item.compraRapida) {
        catItem.precoRegistradoCR = valorFinal;
      } else {
        catItem.precoRegistradoMercado = valorFinal;
        catItem.preco = valorFinal;
      }
    }
  }
  salvarEstado(true);
  renderizarListaCompras();
  atualizarCardResumo();

  fecharModalEditarPrecoDireto();
}

function aoTeclarModalEditarPreco(event) {
  if (event.key === 'Enter') {
    event.preventDefault();
    confirmarSalvarPrecoModal();
  } else if (event.key === 'Escape') {
    event.preventDefault();
    fecharModalEditarPrecoDireto();
  }
}

function sanitizarChaveId(str) {
  return String(str || '')
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]/g, "_");
}

function atualizarBalaoTotalCategoria(categoria) {
  if (!categoria) return;
  const chaveId = sanitizarChaveId(categoria);

  // 1. Atualizar balão em Montar Lista (view-despensa)
  const balaoDespensa = document.getElementById(`balao-total-despensa-${chaveId}`);
  if (balaoDespensa) {
    const itensCat = AppState.catalogo.filter(p => (p.categoria || 'Diversos') === categoria && p.selecionado);
    const totalCat = itensCat.reduce((acc, p) => {
      const precoP = Number(p.precoMedioDF) || Number(p.ultimoPreco) || Number(p.preco) || 10;
      return acc + (p.qtde || 1) * precoP;
    }, 0);

    const valorEl = balaoDespensa.querySelector('.balao-valor');
    if (valorEl) valorEl.textContent = formatarMoeda(totalCat);
    if (totalCat > 0) {
      balaoDespensa.classList.remove('vazio');
    } else {
      balaoDespensa.classList.add('vazio');
    }
  }

  // 2. Atualizar balão em Comprar (view-lista)
  const balaoComprar = document.getElementById(`balao-total-comprar-${chaveId}`);
  if (balaoComprar) {
    const itensListaCat = AppState.listaAtiva.filter(i => !i.compraRapida && (i.categoria || 'Diversos') === categoria);
    const totalComprar = itensListaCat.reduce((acc, i) => {
      const precoI = (ehDispositivoMobile && Number(i.precoRegistradoMercado) > 0)
        ? Number(i.precoRegistradoMercado)
        : (Number(i.precoRegistradoMercado) > 0 ? Number(i.precoRegistradoMercado) : (Number(i.preco) || Number(i.precoMedioDF) || 0));
      return acc + (i.qtde || 1) * precoI;
    }, 0);

    const valorEl = balaoComprar.querySelector('.balao-valor');
    if (valorEl) valorEl.textContent = formatarMoeda(totalComprar);
    if (totalComprar > 0) {
      balaoComprar.classList.remove('vazio');
    } else {
      balaoComprar.classList.add('vazio');
    }
  }

  // 3. Atualizar balão de Compra Rápida Emergencial se existir
  const balaoCR = document.getElementById('balao-total-comprar-_compra_r_pida___emergencial') || document.getElementById('balao-total-comprar-compra_rapida');
  if (balaoCR) {
    const itensCR = AppState.listaAtiva.filter(i => !!i.compraRapida);
    const totalCR = itensCR.reduce((acc, i) => {
      const precoI = (ehDispositivoMobile && Number(i.precoRegistradoMercado) > 0)
        ? Number(i.precoRegistradoMercado)
        : (Number(i.precoRegistradoMercado) > 0 ? Number(i.precoRegistradoMercado) : (Number(i.preco) || Number(i.precoMedioDF) || 0));
      return acc + (i.qtde || 1) * precoI;
    }, 0);
    const valorCREl = balaoCR.querySelector('.balao-valor');
    if (valorCREl) valorCREl.textContent = formatarMoeda(totalCR);
    if (totalCR > 0) balaoCR.classList.remove('vazio');
    else balaoCR.classList.add('vazio');
  }
}

// Renderizar a Lista de Compras Ativa (com Ícones 2D Coloridos)
function renderizarListaCompras() {
  const container = document.getElementById('itens-lista-container');
  if (!container) return;

  atualizarAbasCategoriasInteligente();
  if (typeof atualizarBadgeCompraRapida === 'function') {
    atualizarBadgeCompraRapida();
  }

  // 1. Capturar com precisão a posição de rolagem de todos os contêineres possíveis
  const scrollYAnterior = window.scrollY || document.documentElement.scrollTop || document.body.scrollTop || 0;
  const scrollXAnterior = window.scrollX || document.documentElement.scrollLeft || document.body.scrollLeft || 0;

  const divTabelaAnterior = container.querySelector('.mcol-tabela-scroll');
  const tabelaScrollTopAnterior = divTabelaAnterior ? divTabelaAnterior.scrollTop : 0;
  const tabelaScrollLeftAnterior = divTabelaAnterior ? divTabelaAnterior.scrollLeft : 0;

  const layoutEl = document.querySelector('.layout-conteudo-principal');
  const layoutScrollTopAnterior = layoutEl ? layoutEl.scrollTop : 0;
  const viewListaEl = document.getElementById('view-lista');
  const viewListaScrollTopAnterior = viewListaEl ? viewListaEl.scrollTop : 0;

  const alturaAtual = Math.max(container.offsetHeight, document.documentElement.scrollHeight);
  if (alturaAtual > 0) {
    container.style.minHeight = `${alturaAtual}px`;
  }

  if (AppState.listaAtiva.length === 0) {
    container.innerHTML = `
      <div style="text-align: center; padding: 40px 20px; background: white; border-radius: 16px; border: 1px dashed var(--border);">
        <div style="width: 64px; height: 64px; margin: 0 auto 12px;">${ICONS_2D.padrao}</div>
        <h3 style="font-weight: 700; color: var(--text-main);">Sua lista está vazia!</h3>
        <p style="color: var(--text-muted); font-size: 0.9rem; margin-top: 4px;">
          Digite um item acima, use o microfone por voz, abra a <strong>⚡ Compra Rápida</strong> ou escolha itens na aba <strong>Criar Lista</strong>.
        </p>
      </div>
    `;
    container.style.minHeight = '';
    return;
  }

  // 0. Filtragem por categoria e termo de busca no topo
  let itensListaParaExibir = AppState.listaAtiva;

  if (AppState.filtroCategoria === 'favoritos') {
    itensListaParaExibir = itensListaParaExibir.filter(item => {
      const catItem = AppState.catalogo.find(c => c.id === item.id || c.id === item.catalogoId);
      return !!(item.favorito || (catItem && catItem.favorito));
    });
  } else if (AppState.filtroCategoria && AppState.filtroCategoria !== 'todas') {
    itensListaParaExibir = itensListaParaExibir.filter(item => {
      const catItem = item.categoria || 'Diversos';
      return categoriasSaoIguais(catItem, AppState.filtroCategoria);
    });
  }

  if (termoBuscaLista) {
    itensListaParaExibir = itensListaParaExibir.filter(item => {
      const nomeNorm = (item.nome || '').toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
      const catNorm = (item.categoria || '').toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
      const marcaNorm = (item.marca || '').toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
      return nomeNorm.includes(termoBuscaLista) || catNorm.includes(termoBuscaLista) || marcaNorm.includes(termoBuscaLista);
    });
  }

  if (itensListaParaExibir.length === 0) {
    if (AppState.filtroCategoria && AppState.filtroCategoria !== 'todas') {
      container.innerHTML = `
        <div style="text-align: center; padding: 30px 15px; background: white; border-radius: 12px; border: 1px dashed var(--border);">
          <p style="color: var(--text-muted); font-size: 0.88rem; margin-bottom: 10px;">
            Nenhum item na sua lista dentro da categoria <strong>${AppState.filtroCategoria}</strong>.
          </p>
          <button class="btn-adicionar-topo" style="margin: 0 auto; display: inline-flex;" onclick="filtrarCategoriaGeral('todas')">🌐 Ver Todas as Categorias</button>
        </div>
      `;
      return;
    }

    if (termoBuscaLista) {
      const inputTopo = document.getElementById('input-novo-item');
      const valorDigitado = inputTopo ? inputTopo.value.trim() : termoBuscaLista;
      container.innerHTML = `
        <div style="text-align: center; padding: 25px 15px; background: white; border-radius: 12px; border: 1px dashed var(--border);">
          <p style="color: var(--text-muted); font-size: 0.88rem; margin-bottom: 8px;">
            Nenhum item na lista corresponde a "<strong>${valorDigitado}</strong>".
          </p>
          <button class="btn-adicionar-topo" style="margin: 0 auto; display: inline-flex;" onclick="adicionarItemRapido()">➕ Adicionar "${valorDigitado}" à Lista</button>
        </div>
      `;
      return;
    }
  }

  const chavesRedes = Object.keys(MERCADOS_DF);
  const isMobile = (typeof window !== 'undefined' && (window.innerWidth <= 820 || /Android|iPhone|iPad|iPod|Opera Mini|IEMobile|Mobile/i.test(navigator.userAgent)));
  // Na versão mobile: NUNCA mostrar mercados (sempre ocultos)
  const ocultarMercados = isMobile ? true : !!AppState.modoNoMercado;

  // Calcular totais por mercado para toda a lista ativa
  const totais = {};
  chavesRedes.forEach(r => { totais[r] = 0; });
  AppState.listaAtiva.forEach(item => {
    const qtde = item.qtde || 1;
    chavesRedes.forEach(r => {
      totais[r] += qtde * obterPrecoEstimadoMercado(item, r);
    });
  });

  const redesOrdenadas = [...chavesRedes].sort((a, b) => totais[a] - totais[b]);
  const campeaoId = redesOrdenadas[0];
  const maisCaroId = redesOrdenadas[redesOrdenadas.length - 1];
  const economia = totais[maisCaroId] - totais[campeaoId];

  // Cabeçalho dos 7 Mercados (se não ocultarMercados)
  let colunasCabecalhoMercados = '';
  if (!ocultarMercados) {
    colunasCabecalhoMercados = chavesRedes.map(r => {
      const info = MERCADOS_DF[r];
      const logo = (typeof obterLogoMercado === 'function' && obterLogoMercado(r)) || `logos/${r}.png`;
      const isColunaAtiva = (AppState.mercadoReferencia === r);
      return `
        <th class="mcol-th-rede ${isColunaAtiva ? 'mcol-coluna-ativa' : ''}" 
            onclick="selecionarMercadoReferencia('${r}')" 
            title="Clique para cotar a lista inteira no ${info.nome}">
          <div class="mcol-rede-header-inner">
            <img src="${logo}" class="mcol-rede-logo" onerror="this.outerHTML='<span style=\\'font-size:1.1rem\\'>${info.emoji}</span>'" alt="${info.nome}">
            <span class="mcol-rede-nome">${info.nome}</span>
          </div>
        </th>
      `;
    }).join('');
  }

  const numColunas = (ocultarMercados ? 3 : (3 + chavesRedes.length)) + 1;

  // Agrupar itens: 1º Bloco Destacado no Topo = Compra Rápida / Emergencial; depois categorias normais
  const CHAVE_GRUPO_COMPRA_RAPIDA = '⚡ COMPRA RÁPIDA / EMERGENCIAL';
  const grupos = {};
  const nomesEmergenciaVistos = new Set();
  const idsEmergenciaVistos = new Set();
  const itensEmergencia = itensListaParaExibir.filter(it => {
    if (!it || !it.compraRapida) return false;
    const idKey = String(it.id);
    const nomeKey = (it.nome || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').trim();
    if (idsEmergenciaVistos.has(idKey) || (nomeKey && nomesEmergenciaVistos.has(nomeKey))) return false;
    idsEmergenciaVistos.add(idKey);
    if (nomeKey) nomesEmergenciaVistos.add(nomeKey);
    return true;
  });
  if (itensEmergencia.length > 0) {
    grupos[CHAVE_GRUPO_COMPRA_RAPIDA] = itensEmergencia.map((item, idx) => ({ ...item, indexOriginal: idx }));
  }

  itensListaParaExibir.forEach((item, index) => {
    if (item.compraRapida) return; // Já está destacado no bloco de Compra Rápida no topo
    const cat = item.categoria || 'Diversos';
    if (!grupos[cat]) grupos[cat] = [];
    grupos[cat].push({ ...item, indexOriginal: index });
  });

  let linhasTabelaHtml = '';

  for (const [categoria, itens] of Object.entries(grupos)) {
    const ehGrupoCompraRapida = (categoria === CHAVE_GRUPO_COMPRA_RAPIDA);

    // Ordenação dinâmica dentro da categoria:
    // Itens NÃO pegos primeiro; em Compra Rápida, SEMPRE traz em ordem alfabética (A-Z)!
    // Itens COMPRADOS vão para o final da seção
    itens.sort((a, b) => {
      const aComp = a.comprado ? 1 : 0;
      const bComp = b.comprado ? 1 : 0;
      if (aComp !== bComp) {
        return aComp - bComp; // 0 (não pego) vem antes de 1 (pego)
      }
      if (ehGrupoCompraRapida || AppState.modoCotacao === 'alfabetico') {
        return (a.nome || '').localeCompare(b.nome || '', 'pt-BR', { sensitivity: 'base' });
      }
      return (a.indexOriginal || 0) - (b.indexOriginal || 0);
    });

    // Linha de Cabeçalho da Categoria com os Atacadistas na mesma linha
    const iconeOlhoAberto = `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path><circle cx="12" cy="12" r="3"></circle></svg>`;
    const iconeOlhoFechado = `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"></path><line x1="1" y1="1" x2="23" y2="23"></line></svg>`;

    // Na versão mobile: RETIRAR O OLHO
    let botaoOlhoHtml = '';
    if (!isMobile) {
      botaoOlhoHtml = `
        <button type="button" 
                class="btn-olho-tabela ${ocultarMercados ? 'mercados-ocultos' : ''}" 
                onclick="alternarModoNoMercado()" 
                title="${ocultarMercados ? 'Exibir colunas de supermercados' : 'Ocultar colunas de mercados'}" 
                data-hint="${ocultarMercados ? 'Exibir mercados e cotações' : 'Ocultar mercados'}">
          ${ocultarMercados ? iconeOlhoFechado : iconeOlhoAberto}
        </button>
      `;
    }

    const catChave = ehGrupoCompraRapida ? 'compra_rapida' : sanitizarChaveId(categoria);
    const totalCatComprar = itens.reduce((acc, i) => {
      const p = (ehDispositivoMobile && Number(i.precoRegistradoMercado) > 0)
        ? Number(i.precoRegistradoMercado)
        : (Number(i.precoRegistradoMercado) > 0 ? Number(i.precoRegistradoMercado) : (Number(i.preco) || Number(i.precoMedioDF) || 0));
      return acc + (i.qtde || 1) * p;
    }, 0);
    const temValorComprar = totalCatComprar > 0;
    const thAcoesHtml = isMobile ? '' : `<th class="mcol-th-acoes">${botaoOlhoHtml}</th>`;

    if (ehGrupoCompraRapida) {
      const autorEmergencia = (itens.find(i => i.adicionadoPor)?.adicionadoPor) || 'Casa';
      const ehFundoClaro = (AppState.fundoCompraRapidaClaro !== false);

      // Identifica data e hora mais recentes de inclusão na Compra Rápida
      const tsMaisRecente = itens.reduce((max, it) => {
        const ts = Number(it.adicionadoEmCR || it.adicionadoEm) || (it.adicionadoEm ? new Date(it.adicionadoEm).getTime() : 0);
        return (ts && !isNaN(ts) && ts > max) ? ts : max;
      }, 0) || Date.now();

      const dRef = new Date(tsMaisRecente);
      const dAgora = new Date();
      const ehHoje = (dRef.getFullYear() === dAgora.getFullYear() &&
                      dRef.getMonth() === dAgora.getMonth() &&
                      dRef.getDate() === dAgora.getDate());

      const dOntem = new Date();
      dOntem.setDate(dOntem.getDate() - 1);
      const ehOntem = (dRef.getFullYear() === dOntem.getFullYear() &&
                       dRef.getMonth() === dOntem.getMonth() &&
                       dRef.getDate() === dOntem.getDate());

      let rotuloData = 'HOJE';
      if (ehHoje) {
        rotuloData = 'HOJE';
      } else if (ehOntem) {
        rotuloData = 'ONTEM';
      } else {
        const dd = String(dRef.getDate()).padStart(2, '0');
        const mm = String(dRef.getMonth() + 1).padStart(2, '0');
        rotuloData = `${dd}/${mm}`;
      }

      const hh = String(dRef.getHours()).padStart(2, '0');
      const mm = String(dRef.getMinutes()).padStart(2, '0');
      const horaFormatada = `${hh}:${mm}`;

      linhasTabelaHtml += `
        <tr id="secao-topo-compra-rapida" class="mcol-tr-categoria-separador secao-header-compra-rapida ${ehFundoClaro ? 'fundo-claro' : ''}">
          <th colspan="2" class="mcol-th-categoria-col">
            <div class="categoria-titulo-tabela header-compra-rapida-urgente">
              <div class="cr-header-bloco-esq">
                <span class="categoria-nome-txt cr-titulo-destaque"><span class="cr-comprar-label">Compra Rápida</span></span>
              </div>
              <div class="cr-header-bloco-dir">
                <div class="balao-total-categoria ${temValorComprar ? '' : 'vazio'}" id="balao-total-comprar-compra_rapida" title="Total de Compra Rápida">
                  <span class="balao-valor">${formatarMoeda(totalCatComprar)}</span>
                </div>
                <button type="button" class="btn-cr-header-acao btn-cr-header-add" onclick="abrirModalCompraRapida()" title="Adicionar ou editar produtos em Compra Rápida">+ Itens</button>
              </div>
            </div>
          </th>
          ${colunasCabecalhoMercados}
          ${thAcoesHtml}
        </tr>
      `;
    } else {
      linhasTabelaHtml += `
        <tr class="mcol-tr-categoria-separador">
          <th colspan="2" class="mcol-th-categoria-col">
            <div class="categoria-titulo-tabela">
              <span class="categoria-nome-txt">${categoria}</span>
              <span class="categoria-qtd-badge">(${itens.length} ${itens.length === 1 ? 'item' : 'itens'})</span>
              <div class="balao-total-categoria ${temValorComprar ? '' : 'vazio'}" id="balao-total-comprar-${catChave}" title="Total da Categoria">
                <span class="balao-valor">${formatarMoeda(totalCatComprar)}</span>
              </div>
            </div>
          </th>
          ${colunasCabecalhoMercados}
          ${thAcoesHtml}
        </tr>
      `;
    }

    // Linhas de Itens
    const nomesResumidosVistos = new Set();
    itens.forEach(item => {
      let nomeExibicao = formatarNomeExibicaoCompacto(item.nome);
      if (AppState.modoResumido) {
        nomeExibicao = obterNomeResumido(item.nome);
        const chaveDeduplicacao = nomeExibicao.toLowerCase().trim();
        if (nomesResumidosVistos.has(chaveDeduplicacao)) {
          // No modo resumido, variedades com o mesmo nome resumido não são exibidas ("só exibe a primeira")
          return;
        }
        nomesResumidosVistos.add(chaveDeduplicacao);
      }
      let nomeExibicaoTruncado = truncarNome18Caracteres(nomeExibicao);
      if (item.compraRapida) {
        if (nomeExibicao.length > 20) {
          nomeExibicaoTruncado = nomeExibicao.slice(0, 20).trim() + '...';
        } else {
          nomeExibicaoTruncado = nomeExibicao;
        }
      }

      const qtde = item.qtde || 1;
      const ehFavorito = !!(item.favorito || (AppState.catalogo.find(c => String(c.id) === String(item.id) || String(c.id) === String(item.catalogoId))?.favorito));

      let celulasPrecos = '';
      let badgeMelhor = '';

      if (!ocultarMercados) {
        const precos = {};
        const precosValidos = [];
        chavesRedes.forEach(r => {
          const p = obterPrecoEstimadoMercado(item, r);
          precos[r] = p;
          if (p > 0) precosValidos.push(p);
        });

        const menorPreco = precosValidos.length > 0 ? Math.min(...precosValidos) : -1;
        const melhorRede = menorPreco > 0 ? chavesRedes.find(r => precos[r] === menorPreco) : null;

        celulasPrecos = chavesRedes.map(r => {
          const p = precos[r];
          const isMenor = p > 0 && p === menorPreco;

          let diffHtml = '';
          if (p > 0 && !isMenor && menorPreco > 0) {
            const diffPct = ((p - menorPreco) / menorPreco) * 100;
            const pctTxt = diffPct < 1 ? `+${diffPct.toFixed(1).replace('.', ',')}%` : `+${Math.round(diffPct)}%`;
            diffHtml = `<span class="mcol-tag-diff">${pctTxt}</span>`;
          } else if (isMenor) {
            diffHtml = `<span class="mcol-tag-menor">✓ Menor</span>`;
          }

          const precoTxt = p > 0 ? formatarMoeda(p) : '<span class="mcol-a-cotar">—</span>';

          return `
            <td class="mcol-td-preco ${isMenor ? 'mcol-td-menor-bg' : ''}">
              <div class="mcol-preco-linha-box">
                <span class="mcol-valor ${isMenor ? 'mcol-valor-menor' : ''}">${precoTxt}</span>
                ${diffHtml}
              </div>
            </td>
          `;
        }).join('');
      }

      const isPendente = (itemPendenteDesmarcarId === item.id);
      const classePendente = isPendente ? 'pendente-desmarcar' : '';
      const badgePendente = isPendente 
        ? `<span class="badge-confirmar-desmarcar" onclick="event.stopPropagation(); alternarItemComprado('${item.id}')" title="Clique mais uma vez para desmarcar">⚠️ Toque novamente para desmarcar</span>` 
        : '';

      // No celular (somente mobile): não traz preços, vêm todos 0,00 até falar no mic
      let precoRegistradoValor = 0;
      if (ehDispositivoMobile) {
        precoRegistradoValor = (item.precoRegistradoMercado && Number(item.precoRegistradoMercado) > 0)
          ? Number(item.precoRegistradoMercado)
          : 0;
      } else {
        precoRegistradoValor = (item.precoRegistradoMercado && Number(item.precoRegistradoMercado) > 0)
          ? Number(item.precoRegistradoMercado)
          : (Number(item.preco) || 0);
      }
      const precoFormatadoTxt = formatarMoeda(precoRegistradoValor);

      let marcaHtml = '';

      let badgeCompradorHtml = '';
      if (AppState.exibirCompradorCard !== false && item.comprado && item.compradoPor && !isPendente) {
        badgeCompradorHtml = `<span class="badge-comprado-por" title="Retirado por ${escapeHtml(item.compradoPor)}"><span class="nome-comprador-txt">${escapeHtml(item.compradoPor)} já pegou</span></span>`;
      }

      let tagAutorPedidoHtml = '';
      if (item.compraRapida && !item.comprado) {
        const tsItem = Number(item.adicionadoEmCR || item.adicionadoEm) || (item.adicionadoEm ? new Date(item.adicionadoEm).getTime() : 0);
        let horaItem = '';
        if (tsItem && !isNaN(tsItem) && tsItem > 1000) {
          const dItem = new Date(tsItem);
          const hh = String(dItem.getHours()).padStart(2, '0');
          const mi = String(dItem.getMinutes()).padStart(2, '0');
          horaItem = `${hh}:${mi}`;
        } else {
          const dAgora = new Date();
          horaItem = `${String(dAgora.getHours()).padStart(2, '0')}:${String(dAgora.getMinutes()).padStart(2, '0')}`;
        }
        const autorItem = item.adicionadoPorCR || item.adicionadoPor || 'Casa';
        tagAutorPedidoHtml = `<span class="tag-compra-rapida-card" onclick="alternarItemComprado('${item.id}')" title="Compra Rápida pedida por ${escapeHtml(autorItem)} às ${horaItem}"><span class="tag-cr-autor-preto">${escapeHtml(autorItem)} ${horaItem}</span></span>`;
      } else if (item.novoPedidoCasa && !item.comprado) {
        tagAutorPedidoHtml = `<span class="tag-novo-pedido-casa" onclick="alternarItemComprado('${item.id}')" title="Pedido de ${escapeHtml(item.adicionadoPor || 'Casa')}"><span class="seta-laranja-pedido">▶</span><span class="nome-pedido-txt">${escapeHtml(item.adicionadoPor || 'Casa')}</span></span>`;
      }

      let favBtnHtml = '';
      if (AppState.exibirFavoritoCard !== false) {
        favBtnHtml = `
          <button type="button" class="btn-favorito-item ${ehFavorito ? 'ativo' : ''}" id="btn-fav-lista-${item.id}"
                  title="${ehFavorito ? 'Remover dos favoritos' : 'Tornar favorito'}"
                  onclick="event.stopPropagation(); alternarFavoritoItem('${item.id}', event)">
            <svg width="13" height="13" viewBox="0 0 24 24" fill="${ehFavorito ? '#F59E0B' : 'none'}" stroke="${ehFavorito ? '#D97706' : '#94A3B8'}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
            </svg>
          </button>
        `;
      }

      const marcadoSelComprar = (typeof itensSelecionadosComprar !== 'undefined' && itensSelecionadosComprar.has(String(item.id))) ? 'marcado-selecao-comprar' : '';
      linhasTabelaHtml += `
        <tr class="mcol-tr-item ${item.compraRapida ? 'tr-item-compra-rapida' : ''} ${item.compraRapida && AppState.fundoCompraRapidaClaro !== false ? 'fundo-claro' : ''} ${item.comprado ? 'item-linha-comprado' : ''} ${classePendente} ${marcadoSelComprar}" id="tr-item-${item.id}" data-item-id="${item.id}">
          ${item.compraRapida ? `
            <td colspan="2" class="mcol-td-produto mcol-td-produto-cr">
          ` : `
            <td class="mcol-td-cr-contador-bloco" onclick="alternarItemComprado('${item.id}')">
              <div class="contador-qtde-tabela cr-contador-esq" onclick="event.stopPropagation()">
                <button type="button" class="qtde-num-slider qtde-num-slider-comprar" data-item-id="${item.id}"
                        onpointerdown="iniciarSliderQtdeMontar('${item.id}', this, event, 'comprar')"
                        onclick="event.stopPropagation()"
                        title="Toque para ajustar a quantidade (arraste para a direita para aumentar)">${qtde}</button>
              </div>
            </td>
            <td class="mcol-td-produto">
          `}
            <div class="mcol-prod-card-cell">
              <div class="mcol-prod-linha-principal">
                <div class="mcol-prod-zona-clique-marcar" onclick="alternarItemComprado('${item.id}')" title="${escapeHtml(item.nome)}">
                  <div class="mcol-prod-info-esquerda">
                    <span class="mcol-prod-nome ${item.comprado && !isPendente ? 'texto-riscado' : ''}">${escapeHtml(nomeExibicaoTruncado)}</span>
                    ${marcaHtml}
                    ${badgePendente}
                  </div>
                  ${badgeCompradorHtml}
                  ${tagAutorPedidoHtml}
                </div>
                <div class="mcol-prod-preco-grupo" onclick="event.stopPropagation()">
                  ${favBtnHtml}
                  <button type="button" class="btn-mic-preco-verde" id="btn-mic-item-${item.id}" onclick="event.stopPropagation(); ouvirPrecoItem('${item.id}', this, event)" title="Ditar preço por voz no PC ou Celular (fale ex: 1,10, 55 centavos ou 4 e 35)">
                    <svg viewBox="0 0 24 24" width="12" height="12" fill="currentColor">
                      <path d="M12 14c1.66 0 3-1.34 3-3V5c0-1.66-1.34-3-3-3S9 3.34 9 5v6c0 1.66 1.34 3 3 3z"/>
                      <path d="M17 11c0 2.76-2.24 5-5 5s-5-2.24-5-5H5c0 3.53 2.61 6.43 6 6.92V21h2v-3.08c3.39-.49 6-3.39 6-6.92h-2z"/>
                    </svg>
                  </button>
                  <span class="badge-preco-real ${precoRegistradoValor > 0 ? 'com-preco' : 'sem-preco'}" id="badge-preco-${item.id}" onclick="event.stopPropagation(); editarPrecoItemManualmente('${item.id}', event)" title="Preço do produto (Clique para digitar no teclado ou Limpar)">
                    ${precoFormatadoTxt}
                  </span>
                </div>
              </div>
            </div>
          </td>
          ${celulasPrecos}
          ${isMobile ? '' : `
            <td class="mcol-td-acoes">
              <button class="btn-delete-item-tabela" onclick="removerItem('${item.id}')" title="Remover item da lista">✕</button>
            </td>
          `}
        </tr>
      `;
    });

    if (ehGrupoCompraRapida) {
      const totalColsDivisor = 3 + (ocultarMercados ? 0 : chavesRedes.length) + (isMobile ? 0 : 1);
      linhasTabelaHtml += `
        <tr class="mcol-tr-divisor-compra-rapida" aria-hidden="true">
          <td colspan="${totalColsDivisor}" class="mcol-td-divisor-compra-rapida">
            <div class="linha-pontilhada-pos-compra-rapida"></div>
            <div class="sombra-projetada-pos-compra-rapida"></div>
          </td>
        </tr>
      `;
    }
  }

  // Rodapé com Totais dos Mercados
  let tfootHtml = '';
  if (!ocultarMercados) {
    let celulasTotais = chavesRedes.map(r => {
      const isCampeao = r === campeaoId;
      const isColunaAtiva = (AppState.mercadoReferencia === r);
      return `
        <td class="mcol-td-total ${isCampeao ? 'mcol-td-total-campeao' : ''} ${isColunaAtiva ? 'mcol-coluna-ativa' : ''}" 
            onclick="selecionarMercadoReferencia('${r}')" 
            title="Clique para selecionar o ${MERCADOS_DF[r].nome} como mercado da lista">
          <div class="mcol-total-box">
            <span class="mcol-total-valor">${formatarMoeda(totais[r])}</span>
            ${isCampeao ? '<span class="mcol-campeao-tag">⭐ CAMPEÃO</span>' : ''}
            ${isColunaAtiva ? '<span style="font-size:0.62rem; color:#D97706; font-weight:800;">✓ SELECIONADO</span>' : ''}
          </div>
        </td>
      `;
    }).join('');

    tfootHtml = `
      <tfoot>
        <tr class="mcol-tr-totais">
          <td class="mcol-td-contador-total"></td>
          <td class="mcol-td-totais-label">
            <div style="font-weight: 800; font-size: 0.92rem;">TOTAL ESTIMADO</div>
            <small style="color: var(--text-muted); font-size: 0.72rem;">Soma dos ${AppState.listaAtiva.length} itens</small>
          </td>
          ${celulasTotais}
          ${isMobile ? '' : '<td class="mcol-td-acoes-total"></td>'}
        </tr>
      </tfoot>
    `;
  }

  // Mover a informação de economia e melhor mercado para a Slide Bar à esquerda
  atualizarCardEconomiaSidebar(campeaoId, totais, economia);
  if (typeof atualizarBadgeCompraRapida === 'function') atualizarBadgeCompraRapida();

  // Banner de Corredor Ativo
  let bannerCorredorHtml = '';
  if (AppState.filtroCategoria && AppState.filtroCategoria !== 'todas' && AppState.filtroCategoria !== 'favoritos') {
    const totalCat = itensListaParaExibir.length;
    const pegosCat = itensListaParaExibir.filter(i => i.comprado).length;
    bannerCorredorHtml = `
      <div class="banner-corredor-ativo">
        <div class="banner-corredor-info">
          <span class="banner-corredor-nome">Corredor: <strong>${AppState.filtroCategoria}</strong></span>
          <span class="banner-corredor-progresso">${pegosCat} de ${totalCat} pegos</span>
        </div>
        <button type="button" class="btn-voltar-todos-corredores" onclick="filtrarCategoriaGeral('todas')">🌐 Ver Todos os Corredores</button>
      </div>
    `;
  }

  container.innerHTML = `
    ${bannerCorredorHtml}
    <div class="mcol-tabela-scroll">
      <table class="mcol-tabela-moderna tabela-lista-compras ${ocultarMercados ? 'mercados-ocultos' : ''}">
        <tbody>
          ${linhasTabelaHtml}
        </tbody>
        ${tfootHtml}
      </table>
    </div>
  `;

  if (typeof atualizarBotaoDeletarLoteHeader === 'function') {
    atualizarBotaoDeletarLoteHeader();
  }

  // Preservar e travar a posição de rolagem em todos os contêineres para JAMAIS mover a tela
  const restaurarTodosScrolls = () => {
    const dTab = container.querySelector('.mcol-tabela-scroll');
    if (dTab && tabelaScrollTopAnterior > 0) {
      dTab.scrollTop = tabelaScrollTopAnterior;
      dTab.scrollLeft = tabelaScrollLeftAnterior;
    }
    if (layoutEl && layoutScrollTopAnterior > 0) {
      layoutEl.scrollTop = layoutScrollTopAnterior;
    }
    if (viewListaEl && viewListaScrollTopAnterior > 0) {
      viewListaEl.scrollTop = viewListaScrollTopAnterior;
    }
    if (scrollYAnterior > 0 || scrollXAnterior > 0) {
      window.scrollTo({ top: scrollYAnterior, left: scrollXAnterior, behavior: 'instant' });
    }
  };

  // Restauração síncrona imediata
  restaurarTodosScrolls();

  // Restaurações subsequentes para cobrir reflow e recalculo de altura do navegador
  requestAnimationFrame(() => {
    restaurarTodosScrolls();
    setTimeout(() => {
      restaurarTodosScrolls();
      container.style.minHeight = '';
    }, 25);
    setTimeout(() => {
      restaurarTodosScrolls();
    }, 80);
  });
}

// Catálogo Especial da Despensa com Marcas e Menor Preço (8 Cards Lado a Lado)
const PRODUTOS_DESPENSA_MARCAS = [
  {
    id: 'p_arroz',
    nome: 'ARROZ',
    icone: 'arroz',
    categoria: 'Básicos e Grãos',
    marcas: [
      { nome: 'Camil', preco: 22.25, mercado: 'Atacadão', emoji: '🟠' },
      { nome: 'Tio João', preco: 27.52, mercado: 'Assaí', emoji: '🔵' },
      { nome: 'Cristal', preco: 28.52, mercado: 'Carrefour', emoji: '🟦' }
    ]
  },
  {
    id: 'p_arroz_1kg',
    nome: 'ARROZ 1KG',
    icone: 'arroz_1kg',
    categoria: 'Básicos e Grãos',
    marcas: [
      { nome: 'Camil', preco: 5.90, mercado: 'Dia a Dia', emoji: '🔴' },
      { nome: 'Tio João', preco: 6.50, mercado: 'Assaí', emoji: '🔵' },
      { nome: 'Prato Fino', preco: 7.20, mercado: 'Atacadão', emoji: '🟠' }
    ]
  },
  {
    id: 'p_arroz_int',
    nome: 'ARROZ INTEGRAL',
    icone: 'arroz_integral',
    categoria: 'Básicos e Grãos',
    marcas: [
      { nome: 'Camil', preco: 7.50, mercado: 'Atacadão', emoji: '🟠' },
      { nome: 'Cristal', preco: 7.70, mercado: 'Dia a Dia', emoji: '🔴' },
      { nome: 'Tio João', preco: 7.90, mercado: 'Assaí', emoji: '🔵' }
    ]
  },
  {
    id: 'p_feijao',
    nome: 'FEIJÃO CARIOCA',
    icone: 'feijao',
    categoria: 'Básicos e Grãos',
    marcas: [
      { nome: 'Camil', preco: 6.49, mercado: 'Dia a Dia', emoji: '🔴' },
      { nome: 'Tio Jorge', preco: 6.79, mercado: 'Atacadão', emoji: '🟠' },
      { nome: 'Kicaldo', preco: 6.89, mercado: 'Assaí', emoji: '🔵' }
    ]
  },
  {
    id: 'p_feijao_preto',
    nome: 'FEIJÃO PRETO',
    icone: 'feijao_preto',
    categoria: 'Básicos e Grãos',
    marcas: [
      { nome: 'Camil', preco: 7.99, mercado: 'Dia a Dia', emoji: '🔴' },
      { nome: 'Tio Jorge', preco: 8.29, mercado: 'Atacadão', emoji: '🟠' },
      { nome: 'Kicaldo', preco: 8.39, mercado: 'Assaí', emoji: '🔵' }
    ]
  },
  {
    id: 'p_acucar',
    nome: 'AÇÚCAR',
    icone: 'acucar',
    categoria: 'Básicos e Grãos',
    marcas: [
      { nome: 'Cristal', preco: 15.20, mercado: 'Atacadão', emoji: '🟠' },
      { nome: 'Caravelas', preco: 15.80, mercado: 'Carrefour', emoji: '🟦' },
      { nome: 'União', preco: 16.50, mercado: 'Assaí', emoji: '🔵' }
    ]
  },
  {
    id: 'p_oleo',
    nome: 'ÓLEO',
    icone: 'oleo',
    categoria: 'Básicos e Grãos',
    marcas: [
      { nome: 'Soya', preco: 5.70, mercado: 'Atacadão', emoji: '🟠' },
      { nome: 'Liza', preco: 5.99, mercado: 'Assaí', emoji: '🔵' },
      { nome: 'Salada', preco: 6.20, mercado: 'Big Box', emoji: '🟢' }
    ]
  },
  {
    id: 'p_cafe',
    nome: 'CAFÉ',
    icone: 'cafe',
    categoria: 'Básicos e Grãos',
    marcas: [
      { nome: '3 Corações', preco: 16.90, mercado: 'Atacadão', emoji: '🟠' },
      { nome: 'Pilão', preco: 17.40, mercado: 'Assaí', emoji: '🔵' },
      { nome: 'Melitta', preco: 17.90, mercado: 'Carrefour', emoji: '🟦' }
    ]
  },
  {
    id: 'p_leite',
    nome: 'LEITE',
    icone: 'leite',
    categoria: 'Laticínios e Frios',
    marcas: [
      { nome: 'Piracanjuba', preco: 4.39, mercado: 'Atacadão', emoji: '🟠' },
      { nome: 'Ninho', preco: 5.59, mercado: 'Assaí', emoji: '🔵' },
      { nome: 'Leitíssimo', preco: 7.79, mercado: 'Carrefour', emoji: '🟦' }
    ]
  },
  {
    id: 'p_macarrao',
    nome: 'MACARRÃO',
    icone: 'macarrao',
    categoria: 'Básicos e Grãos',
    marcas: [
      { nome: 'Adria', preco: 3.99, mercado: 'Atacadão', emoji: '🟠' },
      { nome: 'Renata', preco: 4.20, mercado: 'Assaí', emoji: '🔵' },
      { nome: 'Barilla', preco: 5.90, mercado: 'Carrefour', emoji: '🟦' }
    ]
  },
  {
    id: 'p_farinha',
    nome: 'FARINHA',
    icone: 'farinha',
    categoria: 'Básicos e Grãos',
    marcas: [
      { nome: 'Emegê', preco: 4.99, mercado: 'Atacadão', emoji: '🟠' },
      { nome: 'Rosa Branca', preco: 4.99, mercado: 'Assaí', emoji: '🔵' },
      { nome: 'Sol', preco: 5.10, mercado: 'Assaí', emoji: '🔵' },
      { nome: 'Finna', preco: 5.20, mercado: 'Big Box', emoji: '🟢' },
      { nome: 'Dona Benta', preco: 5.40, mercado: 'Atacadão', emoji: '🟠' }
    ]
  },
  {
    id: 'p_frango',
    nome: 'FRANGO',
    icone: 'frango',
    categoria: 'Carnes e Proteínas',
    marcas: [
      { nome: 'Seara', preco: 17.90, mercado: 'Atacadão', emoji: '🟠' },
      { nome: 'Sadia', preco: 18.50, mercado: 'Assaí', emoji: '🔵' },
      { nome: 'Friboi', preco: 19.90, mercado: 'Carrefour', emoji: '🟦' }
    ]
  },
  {
    id: 'p_carne',
    nome: 'CARNE',
    icone: 'carne',
    categoria: 'Carnes e Proteínas',
    marcas: [
      { nome: 'Friboi', preco: 31.90, mercado: 'Atacadão', emoji: '🟠' },
      { nome: 'Maturatta', preco: 34.50, mercado: 'Assaí', emoji: '🔵' },
      { nome: 'Sadia', preco: 35.90, mercado: 'Carrefour', emoji: '🟦' }
    ]
  },
  {
    id: 'p_queijo',
    nome: 'QUEIJO',
    icone: 'queijo',
    categoria: 'Laticínios e Frios',
    marcas: [
      { nome: 'Piracanjuba', preco: 8.70, mercado: 'Atacadão', emoji: '🟠' },
      { nome: 'Crioulo', preco: 9.50, mercado: 'Assaí', emoji: '🔵' },
      { nome: 'Tirolez', preco: 10.80, mercado: 'Big Box', emoji: '🟢' }
    ]
  },
  {
    id: 'p_manteiga',
    nome: 'MANTEIGA',
    icone: 'manteiga',
    categoria: 'Laticínios e Frios',
    marcas: [
      { nome: 'Itambé', preco: 10.40, mercado: 'Atacadão', emoji: '🟠' },
      { nome: 'Batavo', preco: 11.20, mercado: 'Assaí', emoji: '🔵' },
      { nome: 'Aviação', preco: 12.90, mercado: 'Big Box', emoji: '🟢' }
    ]
  },
  {
    id: 'p_sabao',
    nome: 'SABÃO',
    icone: 'sabao',
    categoria: 'Limpeza',
    marcas: [
      { nome: 'Brilhante', preco: 17.90, mercado: 'Assaí', emoji: '🔵' },
      { nome: 'OMO', preco: 22.90, mercado: 'Atacadão', emoji: '🟠' },
      { nome: 'Ariel', preco: 23.50, mercado: 'Carrefour', emoji: '🟦' }
    ]
  },
  {
    id: 'p_amaciante',
    nome: 'AMACIANTE',
    icone: 'amaciante',
    categoria: 'Limpeza',
    marcas: [
      { nome: 'Ypê', preco: 11.90, mercado: 'Atacadão', emoji: '🟠' },
      { nome: 'Comfort', preco: 15.90, mercado: 'Assaí', emoji: '🔵' },
      { nome: 'Downy', preco: 17.90, mercado: 'Carrefour', emoji: '🟦' }
    ]
  },
  {
    id: 'p_detergente',
    nome: 'DETERGENTE',
    icone: 'detergente',
    categoria: 'Limpeza',
    marcas: [
      { nome: 'Minuano', preco: 1.99, mercado: 'Assaí', emoji: '🔵' },
      { nome: 'Ypê', preco: 2.09, mercado: 'Atacadão', emoji: '🟠' },
      { nome: 'Limpol', preco: 2.15, mercado: 'Big Box', emoji: '🟢' }
    ]
  },
  {
    id: 'p_sanitaria',
    nome: 'QBOA/CLORO',
    icone: 'sanitaria',
    categoria: 'Limpeza',
    marcas: [
      { nome: 'Dragão', preco: 3.99, mercado: 'Assaí', emoji: '🔵' },
      { nome: 'Qboa', preco: 4.70, mercado: 'Atacadão', emoji: '🟠' },
      { nome: 'Brilhante', preco: 5.20, mercado: 'Carrefour', emoji: '🟦' }
    ]
  },
  {
    id: 'p_dente',
    nome: 'CREME DENTAL',
    icone: 'dente',
    categoria: 'Higiene',
    marcas: [
      { nome: 'Sorriso', preco: 3.49, mercado: 'Carrefour', emoji: '🟦' },
      { nome: 'Close Up', preco: 3.79, mercado: 'Carrefour', emoji: '🟦' },
      { nome: 'Colgate', preco: 3.99, mercado: 'Carrefour', emoji: '🟦' },
      { nome: 'Oral-B', preco: 6.49, mercado: 'Carrefour', emoji: '🟦' },
      { nome: 'Sensodyne', preco: 14.90, mercado: 'Carrefour', emoji: '🟦' }
    ]
  }
];

// Filtros e Ordenação da Despensa e Busca no Topo
let termoBuscaTopo = '';
let termoBuscaDespensa = '';
let termoBuscaLista = '';
let ordemAlfabeticaDespensa = true;
let categoriaAtivaDespensa = 'todas';

function configurarBuscaGlobal() {
  const inputBusca = document.getElementById('input-novo-item');
  const containerBusca = document.querySelector('.busca-topo-reduzida');

  // Fecha o dropdown flutuante ao clicar fora
  document.addEventListener('click', (e) => {
    if (containerBusca && !containerBusca.contains(e.target)) {
      fecharDropdownSugestoesTopo();
    }
  });

  // Reabre sugestões ao focar no campo se houver texto
  if (inputBusca) {
    inputBusca.addEventListener('focus', () => {
      if (inputBusca.value.trim().length > 0) {
        renderizarDropdownSugestoesTopo(inputBusca.value.trim());
      }
    });
  }

  // Tecla global: Se o usuário começar a digitar qualquer letra (na tela principal, na Compra Rápida ou com o modal de Presets aberto)
  document.addEventListener('keydown', (e) => {
    // Se já estiver focado em algum input, textarea ou select, ignora
    const tag = (document.activeElement && document.activeElement.tagName) || '';
    if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;

    // Apenas teclas alfanuméricas simples (sem Ctrl, Alt ou Meta)
    if (e.key && e.key.length === 1 && !e.ctrlKey && !e.altKey && !e.metaKey) {
      // 0. Se o modal de Compra Rápida (FAVOR COMPRAR!!) estiver aberto, já cai direto no campo de pesquisa
      const modalCR = document.getElementById('modal-compra-rapida');
      if (modalCR && modalCR.style.display !== 'none' && modalCR.style.display !== '') {
        const inputCR = document.getElementById('input-busca-compra-rapida');
        if (inputCR) {
          inputCR.focus();
        }
        return;
      }

      // 1. Se o modal de Presets / Gaveta estiver aberto
      const modalPresets = document.getElementById('modal-presets-lista');
      if (modalPresets && modalPresets.style.display !== 'none' && modalPresets.style.display !== '') {
        const drawerPresets = document.getElementById('modal-presets-lado-direito');
        if (!drawerPresets || drawerPresets.style.display === 'none' || drawerPresets.style.display === '') {
          if (typeof PRESETS_LISTA !== 'undefined' && PRESETS_LISTA.length > 0) {
            abrirDetalhesItensPreset(PRESETS_LISTA[0].id);
          }
        }
        const inputDrawer = document.getElementById('input-busca-drawer-preset');
        if (inputDrawer) {
          inputDrawer.focus();
        }
        return;
      }

      // Se estiver com outro modal aberto, não intercepta
      const modalAberto = document.querySelector('.modal-overlay[style*="display: flex"], .modal-overlay[style*="display: block"]');
      if (modalAberto) return;

      if (AppState.abaAtiva !== 'lista' && AppState.abaAtiva !== 'despensa') return;

      if (inputBusca) {
        inputBusca.focus();
        // A tecla pressionada entrará automaticamente no campo
      }
    }
  });
}

let sugestaoIndiceTeclado = -1;
let timerInatividadeBusca = null;

// Ativa expansão da busca para a direita ocultando outros botões e mantendo apenas o usuário
function ativarFocoBuscaTopo() {
  const header = document.querySelector('.header-otimizado-l1');
  const containerBusca = document.querySelector('.busca-topo-reduzida');
  if (header) header.classList.add('busca-focada');
  if (containerBusca) containerBusca.classList.add('foco-ativo');
}

// Desativa expansão da busca se o campo for desmarcado e estiver vazio
function desativarFocoBuscaTopo() {
  setTimeout(() => {
    const input = document.getElementById('input-novo-item');
    if (input && input.value.trim().length === 0 && document.activeElement !== input) {
      const header = document.querySelector('.header-otimizado-l1');
      const containerBusca = document.querySelector('.busca-topo-reduzida');
      if (header) header.classList.remove('busca-focada');
      if (containerBusca) containerBusca.classList.remove('foco-ativo');
    }
  }, 250);
}

// Obtém o valor salvo do slider de tempo de pesquisa (4 a 30 seg, ou 31 = Até ESC / Fechar)
function obterValorSliderTempoPesquisa() {
  const salvo = localStorage.getItem('cfg_tempo_exibicao_pesquisa');
  if (salvo !== null) {
    const num = parseInt(salvo, 10);
    if (!isNaN(num) && num >= 4 && num <= 31) return num;
  }
  return 15; // Padrão: 15 segundos
}

// Retorna o tempo em milissegundos (ou 0 se for "Até ESC ou Fechar")
function obterTempoExibicaoPesquisaMs() {
  const val = obterValorSliderTempoPesquisa();
  if (val >= 31) return 0; // 0 = Sem limite de tempo (apenas ESC ou Fechar)
  return val * 1000;
}

// Agenda ou renova o timer de inatividade da busca de acordo com a configuração
function agendarTimerInatividadeBusca() {
  if (timerInatividadeBusca) {
    clearTimeout(timerInatividadeBusca);
    timerInatividadeBusca = null;
  }
  const tempoMs = obterTempoExibicaoPesquisaMs();
  if (tempoMs > 0) {
    timerInatividadeBusca = setTimeout(() => {
      limparCampoBuscaInatividade();
    }, tempoMs);
  }
}

// Chamado ao mover o slider ou clicar nos atalhos de tempo nas Configurações
function aoAlterarSliderTempoPesquisa(valor) {
  const num = Math.max(4, Math.min(31, parseInt(valor, 10) || 15));
  localStorage.setItem('cfg_tempo_exibicao_pesquisa', String(num));
  if (typeof AppState !== 'undefined') {
    AppState.tempoExibicaoPesquisa = num;
  }
  atualizarVisualSliderTempoPesquisa(num);

  // Se houver uma pesquisa aberta no momento, já aplica o novo tempo imediatamente
  const inputBusca = document.getElementById('input-novo-item');
  if (inputBusca && inputBusca.value.trim().length > 0) {
    agendarTimerInatividadeBusca();
  }
}

// Sincroniza o slider, o badge de texto e os botões de marcação rápida no modal de Configurações
function atualizarVisualSliderTempoPesquisa(valorForcado) {
  const val = valorForcado !== undefined ? valorForcado : obterValorSliderTempoPesquisa();
  const slider = document.getElementById('slider-tempo-pesquisa');
  const badge = document.getElementById('badge-tempo-pesquisa');

  if (slider && String(slider.value) !== String(val)) {
    slider.value = val;
  }
  if (badge) {
    if (val >= 31) {
      badge.textContent = 'Até ESC / Fechar';
      badge.classList.add('modo-infinito');
    } else {
      badge.textContent = `${val} seg`;
      badge.classList.remove('modo-infinito');
    }
  }

  // Destaca a marca ativa abaixo do slider
  const marcas = document.querySelectorAll('.cfg-slider-marcas span');
  if (marcas.length >= 5) {
    const valoresMarcas = [4, 8, 15, 30, 31];
    marcas.forEach((el, idx) => {
      el.classList.toggle('marca-ativa', valoresMarcas[idx] === val);
    });
  }
}

// Remove estado visual de digitação e limpa timer de inatividade
function resetarEstadoDigitacaoBusca() {
  if (timerInatividadeBusca) {
    clearTimeout(timerInatividadeBusca);
    timerInatividadeBusca = null;
  }
  const containerBusca = document.querySelector('.busca-topo-reduzida');
  const inputBusca = document.getElementById('input-novo-item');
  const btnLimpar = document.getElementById('btn-limpar-busca-topo');
  if (containerBusca) containerBusca.classList.remove('digitando-ativo');
  if (inputBusca) inputBusca.classList.remove('digitando-ativo');
  if (inputBusca && inputBusca.value.trim().length === 0) {
    if (btnLimpar) btnLimpar.style.display = 'none';
    if (document.activeElement !== inputBusca) {
      const header = document.querySelector('.header-otimizado-l1');
      if (header) header.classList.remove('busca-focada');
      if (containerBusca) containerBusca.classList.remove('foco-ativo');
    }
  }
}

// Verifica se o termo digitado existe no catálogo e controla a exibição do botão "Adicionar"
function verificarExibicaoBotaoAdicionar(termoOriginal) {
  const btnAdicionar = document.getElementById('btn-adicionar-topo-header') || document.querySelector('.busca-topo-reduzida .btn-adicionar-topo');
  if (!btnAdicionar) return;

  const termoLimpo = (termoOriginal || '').trim();
  if (termoLimpo.length === 0) {
    btnAdicionar.style.display = 'none';
    return;
  }

  const termoNorm = termoLimpo.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");

  // Verifica se o item já existe no catálogo
  const itemExisteNoCatalogo = (AppState.catalogo || []).some(p => {
    const nomeNorm = (p.nome || '').toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
    return nomeNorm === termoNorm;
  });

  // Também verifica se a busca encontrou itens na listagem ativa
  let encontrouItens = false;
  if (AppState.abaAtiva === 'despensa') {
    encontrouItens = (AppState.catalogo || []).some(p => {
      const nomeNorm = (p.nome || '').toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
      return nomeNorm.includes(termoNorm);
    });
  } else {
    encontrouItens = (AppState.listaAtiva || []).some(p => {
      const nomeNorm = (p.nome || '').toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
      return nomeNorm.includes(termoNorm);
    });
  }

  // O botão "Adicionar" SÓ APARECE se começar a digitar algo que NÃO exista!
  if (!itemExisteNoCatalogo && !encontrouItens) {
    btnAdicionar.style.display = 'inline-flex';
  } else {
    btnAdicionar.style.display = 'none';
  }
}

// Limpa o campo de busca e fecha resultados (por tempo de inatividade, tecla ESC ou botão ✕)
function limparCampoBuscaInatividade() {
  const input = document.getElementById('input-novo-item');
  if (input) {
    input.value = '';
    if (document.activeElement === input) input.blur();
  }
  const btnLimpar = document.getElementById('btn-limpar-busca-topo');
  if (btnLimpar) btnLimpar.style.display = 'none';
  resetarEstadoDigitacaoBusca();
  const header = document.querySelector('.header-otimizado-l1');
  const containerBusca = document.querySelector('.busca-topo-reduzida');
  if (header) header.classList.remove('busca-focada');
  if (containerBusca) containerBusca.classList.remove('foco-ativo');
  termoBuscaTopo = '';
  termoBuscaDespensa = '';
  termoBuscaLista = '';
  fecharDropdownSugestoesTopo();
  verificarExibicaoBotaoAdicionar('');

  if (AppState.abaAtiva === 'despensa') {
    renderizarDespensa();
  } else {
    renderizarListaCompras();
  }
}

function aoDigitarBuscaTopo(termo) {
  const containerBusca = document.querySelector('.busca-topo-reduzida');
  const inputBusca = document.getElementById('input-novo-item');
  const btnLimpar = document.getElementById('btn-limpar-busca-topo');

  // Limpa qualquer timer anterior a cada toque de tecla
  if (timerInatividadeBusca) {
    clearTimeout(timerInatividadeBusca);
    timerInatividadeBusca = null;
  }

  const termoLimpo = (termo || '').trim();
  termoBuscaTopo = termoLimpo.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");

  if (termoLimpo.length > 0) {
    // Ao digitar: bordas vermelhas brilhosas, botão ✕ visível e timer conforme configuração
    if (containerBusca) containerBusca.classList.add('digitando-ativo');
    if (inputBusca) inputBusca.classList.add('digitando-ativo');
    if (btnLimpar) btnLimpar.style.display = 'inline-flex';

    agendarTimerInatividadeBusca();
  } else {
    if (containerBusca) containerBusca.classList.remove('digitando-ativo');
    if (inputBusca) inputBusca.classList.remove('digitando-ativo');
    if (btnLimpar) btnLimpar.style.display = 'none';
  }

  // Regra: O botão "Adicionar" SÓ APARECE se começar a digitar algo que NÃO exista
  verificarExibicaoBotaoAdicionar(termoLimpo);

  // 1. Atualiza visualização na aba ativa embaixo
  if (AppState.abaAtiva === 'despensa') {
    termoBuscaDespensa = termoBuscaTopo;
    renderizarDespensa();
  } else {
    termoBuscaLista = termoBuscaTopo;
    renderizarListaCompras();
  }

  // 2. Imediatamente exibe e filtra o dropdown flutuante sobre o menu
  if (termoLimpo.length > 0) {
    renderizarDropdownSugestoesTopo(termoLimpo);
  } else {
    fecharDropdownSugestoesTopo();
  }
}

function fecharDropdownSugestoesTopo() {
  const dropdown = document.getElementById('dropdown-sugestoes-topo');
  if (dropdown) {
    dropdown.style.display = 'none';
    dropdown.innerHTML = '';
  }
  sugestaoIndiceTeclado = -1;
}

function renderizarDropdownSugestoesTopo(termoOriginal) {
  const dropdown = document.getElementById('dropdown-sugestoes-topo');
  if (!dropdown) return;

  // Renova o timer se o usuário rolar ou interagir com a lista de sugestões
  dropdown.onscroll = () => agendarTimerInatividadeBusca();
  dropdown.ontouchmove = () => agendarTimerInatividadeBusca();
  dropdown.onmousemove = () => agendarTimerInatividadeBusca();

  const termoNorm = termoOriginal.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  sugestaoIndiceTeclado = -1;

  // Mapa de itens para evitar duplicidades
  const itensEncontrados = [];
  const idsVistos = new Set();

  // Busca prioritária no catálogo atual
  AppState.catalogo.forEach(item => {
    const nomeNorm = (item.nome || '').toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
    const catNorm = (item.categoria || '').toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
    const marcaNorm = (item.marca || '').toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");

    if (nomeNorm.includes(termoNorm) || catNorm.includes(termoNorm) || marcaNorm.includes(termoNorm)) {
      idsVistos.add(String(item.id));
      const comecaCom = nomeNorm.startsWith(termoNorm);
      itensEncontrados.push({ item, comecaCom });
    }
  });

  // Também busca no catálogo mestre expandido se ainda não estiver visto
  CATALOGO_PADRAO_EXPANDIDO.forEach(padrao => {
    if (!idsVistos.has(String(padrao.id))) {
      const nomeNorm = (padrao.nome || '').toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
      const catNorm = (padrao.categoria || '').toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
      if (nomeNorm.includes(termoNorm) || catNorm.includes(termoNorm)) {
        idsVistos.add(String(padrao.id));
        const comecaCom = nomeNorm.startsWith(termoNorm);
        itensEncontrados.push({ item: padrao, comecaCom });
      }
    }
  });

  // Ordena: itens que começam com o termo digitado primeiro!
  itensEncontrados.sort((a, b) => {
    if (a.comecaCom && !b.comecaCom) return -1;
    if (!a.comecaCom && b.comecaCom) return 1;
    return a.item.nome.localeCompare(b.item.nome);
  });

  const refMercado = AppState.mercadoReferencia && AppState.mercadoReferencia !== 'todos' ? AppState.mercadoReferencia : 'nenhum';
  const valTempo = obterValorSliderTempoPesquisa();
  const infoTempoTxt = valTempo >= 31 ? 'Fixo até ESC/Fechar' : `Fecha em ${valTempo}s`;
  let html = '';

  // Cabeçalho rápido com info e botão Fechar (ESC)
  html += `
    <div class="sugestao-cabecalho-secao sugestao-cabecalho-topo">
      <span>🔍 PESQUISA (${itensEncontrados.length} encontrados) • <em style="font-style:normal; opacity:0.8;">${infoTempoTxt}</em></span>
      <button type="button" class="btn-fechar-sugestoes-topo" onclick="limparCampoBuscaInatividade()" title="Fechar pesquisa (Tecla ESC)">✕ Fechar</button>
    </div>
  `;

  // Opção Rápida de Criar / Adicionar o que foi digitado
  html += `
    <div class="sugestao-item-row sugestao-row-criar-novo" onclick="selecionarSugestaoCriarNovo('${escapeHtml(termoOriginal)}')">
      <div class="sugestao-info-esquerda">
        <span style="font-size: 1.15rem;">➕</span>
        <div class="sugestao-textos-box">
          <span class="sugestao-nome-prod">Adicionar "<strong>${escapeHtml(termoOriginal)}</strong>"</span>
          <span class="sugestao-meta-box">Pressione Enter ou clique para adicionar à lista</span>
        </div>
      </div>
      <span class="sugestao-btn-badge sugestao-btn-add">Adicionar ↵</span>
    </div>
  `;

  if (itensEncontrados.length > 0) {

    // Limita a 10 resultados para manter a caixa rápida e limpa
    itensEncontrados.slice(0, 10).forEach(({ item }) => {
      const iconeSvg = obterIcone2D(item.nome, item.icone);
      const precoEstimado = obterPrecoEstimadoMercado(item, refMercado);
      const precoTxt = precoEstimado > 0 ? formatarMoeda(precoEstimado) : '';

      // Verifica se o item já está na lista ou marcado na despensa
      const estaNaLista = AppState.listaAtiva.some(i => 
        String(i.id) === String(item.id) || 
        (i.nome || '').toLowerCase().trim() === (item.nome || '').toLowerCase().trim()
      );
      const estaMarcadoDespensa = !!item.selecionado;

      let badgeAcao = '';
      if (AppState.abaAtiva === 'despensa') {
        if (estaMarcadoDespensa) {
          badgeAcao = `<span class="sugestao-btn-badge sugestao-btn-marcado" title="Clique para desmarcar">✓ Marcado</span>`;
        } else {
          badgeAcao = `<span class="sugestao-btn-badge sugestao-btn-add" title="Clique para marcar">➕ Marcar</span>`;
        }
      } else {
        if (estaNaLista) {
          badgeAcao = `<span class="sugestao-btn-badge sugestao-btn-marcado" title="Já está na sua lista">✓ Na Lista</span>`;
        } else {
          badgeAcao = `<span class="sugestao-btn-badge sugestao-btn-add" title="Adicionar à lista">➕ Adicionar</span>`;
        }
      }

      const nomeDestacado = destacarTextoBusca(item.nome, termoOriginal);

      html += `
        <div class="sugestao-item-row" data-id="${item.id}" onclick="alternarItemPeloDropdown('${item.id}', event)">
          <div class="sugestao-info-esquerda">
            <div class="sugestao-icone-box">${iconeSvg}</div>
            <div class="sugestao-textos-box">
              <span class="sugestao-nome-prod">${nomeDestacado}</span>
              <div class="sugestao-meta-box">
                <span>${item.categoria || 'Diversos'}</span>
                ${item.marca ? `<span>• ${item.marca}</span>` : ''}
              </div>
            </div>
          </div>
          <div style="display: flex; align-items: center; gap: 8px;">
            ${precoTxt ? `<span class="sugestao-preco-tag">${precoTxt}</span>` : ''}
            ${badgeAcao}
          </div>
        </div>
      `;
    });
  }

  dropdown.innerHTML = html;
  dropdown.style.display = 'block';
}

function destacarTextoBusca(texto, termo) {
  if (!termo) return escapeHtml(texto);
  const re = new RegExp(`(${escapeRegex(termo)})`, 'gi');
  return escapeHtml(texto).replace(re, '<span class="sugestao-termo-match">$1</span>');
}

function escapeRegex(string) {
  return string.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function alternarItemPeloDropdown(itemId, event) {
  if (event) event.stopPropagation();

  let prod = AppState.catalogo.find(p => String(p.id) === String(itemId) || String(p.catalogoId) === String(itemId));
  let criadoDoPadrao = false;
  if (!prod) {
    const padrao = CATALOGO_PADRAO_EXPANDIDO.find(p => String(p.id) === String(itemId));
    if (padrao) {
      prod = { ...padrao, selecionado: false, qtde: 1 };
      AppState.catalogo.unshift(prod);
      criadoDoPadrao = true;
    }
  }

  if (prod) {
    // Se estiver na aba Criar Lista (despensa) e o item já estava marcado, desmarca (desiste)
    if (AppState.abaAtiva === 'despensa' && prod.selecionado && !criadoDoPadrao) {
      prod.selecionado = false;
      prod.comprado = false;
      prod.novoPedidoCasa = false;
      sincronizarListaAtivaComCatalogo();
      registrarEventoSincronizacao('desistiu', [prod.nome]);
      registrarTimestampModificacaoItem(prod.id);
    } else {
      prod.selecionado = true;
      prod.comprado = false;
      prod.precoRegistradoMercado = 0;
      prod.adicionadoPor = AppState.usuarioAtivo || 'Irandy';
      prod.adicionadoEm = Date.now();
      prod.novoPedidoCasa = (AppState.abaAtiva === 'despensa');

      if (AppState.abaAtiva === 'despensa') {
        prod.qtde = prod.qtde || 1;
      } else {
        // Aba Lista de Compra: se já estiver na lista ativa, incrementa quantidade
        const jaNaLista = AppState.listaAtiva.find(i => String(i.id) === String(prod.id));
        if (jaNaLista) {
          jaNaLista.qtde = (jaNaLista.qtde || 1) + 1;
        }
      }
      sincronizarListaAtivaComCatalogo();
      registrarEventoSincronizacao('adicionado', [prod.nome]);
      registrarTimestampModificacaoItem(prod.id);
    }
  }

  salvarEstado(true);
  atualizarCardResumo();
  if (AppState.abaAtiva === 'despensa') renderizarDespensa();
  else renderizarListaCompras();

  // Limpa o input e fecha sugestões com feedback positivo
  const input = document.getElementById('input-novo-item');
  if (input) {
    input.value = '';
    input.focus();
  }
  const btnLimpar = document.getElementById('btn-limpar-busca-topo');
  if (btnLimpar) btnLimpar.style.display = 'none';
  resetarEstadoDigitacaoBusca();
  termoBuscaTopo = '';
  termoBuscaDespensa = '';
  termoBuscaLista = '';
  fecharDropdownSugestoesTopo();
}

function selecionarSugestaoCriarNovo(termo) {
  const input = document.getElementById('input-novo-item');
  if (input) input.value = termo;
  adicionarItemRapido();
  fecharDropdownSugestoesTopo();
}

function gerenciarTeclasBuscaTopo(event) {
  const dropdown = document.getElementById('dropdown-sugestoes-topo');
  const aberto = dropdown && dropdown.style.display !== 'none';

  if (event.key === 'Escape') {
    event.preventDefault();
    limparCampoBuscaInatividade();
    return;
  }

  if (event.key === 'ArrowDown' && aberto) {
    event.preventDefault();
    const rows = dropdown.querySelectorAll('.sugestao-item-row');
    if (rows.length === 0) return;
    sugestaoIndiceTeclado = (sugestaoIndiceTeclado + 1) % rows.length;
    rows.forEach((r, idx) => {
      r.classList.toggle('ativo-teclado', idx === sugestaoIndiceTeclado);
      if (idx === sugestaoIndiceTeclado) r.scrollIntoView({ block: 'nearest' });
    });
    return;
  }

  if (event.key === 'ArrowUp' && aberto) {
    event.preventDefault();
    const rows = dropdown.querySelectorAll('.sugestao-item-row');
    if (rows.length === 0) return;
    sugestaoIndiceTeclado = (sugestaoIndiceTeclado - 1 + rows.length) % rows.length;
    rows.forEach((r, idx) => {
      r.classList.toggle('ativo-teclado', idx === sugestaoIndiceTeclado);
      if (idx === sugestaoIndiceTeclado) r.scrollIntoView({ block: 'nearest' });
    });
    return;
  }

  if (event.key === 'Enter') {
    event.preventDefault();
    if (aberto && sugestaoIndiceTeclado >= 0) {
      const rows = dropdown.querySelectorAll('.sugestao-item-row');
      if (rows[sugestaoIndiceTeclado]) {
        rows[sugestaoIndiceTeclado].click();
        return;
      }
    }
    adicionarItemRapido();
    fecharDropdownSugestoesTopo();
  }
}

// Permite fechar os resultados da pesquisa com ESC mesmo se o campo perder o foco
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    const dropdown = document.getElementById('dropdown-sugestoes-topo');
    const input = document.getElementById('input-novo-item');
    const temBuscaAtiva = (dropdown && dropdown.style.display !== 'none') || (input && input.value.trim().length > 0);
    if (temBuscaAtiva) {
      limparCampoBuscaInatividade();
    }
  }
});

function filtrarItensDespensa(termo) {
  termoBuscaDespensa = (termo || '').trim().toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  renderizarDespensa();
}

function filtrarCategoriaGeral(categoria, botaoEl) {
  // Se clicou na estrela de favoritos e ela já está ativa, desmarca e ativa Geral ('todas')
  if (categoria === 'favoritos' && (AppState.filtroCategoria === 'favoritos' || categoriaAtivaDespensa === 'favoritos')) {
    categoria = 'todas';
  } else if (categoria === AppState.filtroCategoria && categoria !== 'todas') {
    // Se clicar na mesma categoria já selecionada, desmarca e volta para 'todas'
    categoria = 'todas';
  }

  AppState.filtroCategoria = categoria;
  categoriaAtivaDespensa = categoria;
  
  // Atualiza classes ativas nas abas
  const abas = document.querySelectorAll('.despensa-aba-tab');
  abas.forEach(b => {
    const catAba = b.getAttribute('data-categoria');
    if (catAba === categoria || (catAba === 'todas' && categoria === 'todas')) {
      b.classList.add('ativa');
    } else {
      b.classList.remove('ativa');
    }
  });

  renderizarTudo();
}

// Alias para compatibilidade
function filtrarCategoriaDespensa(categoria, botaoEl) {
  filtrarCategoriaGeral(categoria, botaoEl);
}

// Ordenação Alfabética Geral (compatível com Lista de Compras, Montar Lista e Mercados)
function alternarOrdemAlfabeticaGeral() {
  if (AppState.abaAtiva === 'mercados') {
    alternarOrdenacaoMercados('alfabetico');
  } else if (AppState.abaAtiva === 'lista') {
    if (AppState.modoCotacao === 'alfabetico') {
      aplicarModoCotacao('mais_baratos');
    } else {
      aplicarModoCotacao('alfabetico');
    }
  } else {
    alternarOrdemAlfabeticaDespensa();
  }
  atualizarVisualBotaoOrdemAlfabetica();
}

function alternarOrdemAlfabeticaDespensa() {
  ordemAlfabeticaDespensa = !ordemAlfabeticaDespensa;
  atualizarVisualBotaoOrdemAlfabetica();
  renderizarDespensa();
}

function atualizarVisualBotaoOrdemAlfabetica() {
  const btn = document.getElementById('btn-ordem-alfabetica');
  if (!btn) return;
  let ativo = false;
  if (AppState.abaAtiva === 'lista') {
    ativo = (AppState.modoCotacao === 'alfabetico');
  } else if (AppState.abaAtiva === 'despensa') {
    ativo = !!ordemAlfabeticaDespensa;
  } else if (AppState.abaAtiva === 'mercados') {
    ativo = (AppState.ordenacaoMercados === 'alfabetico_az');
  }
  if (ativo) {
    btn.classList.add('ativo');
    btn.classList.add('ativo-filtro');
    btn.title = "Ordenado de A a Z (Ativo - Toque para alternar)";
  } else {
    btn.classList.remove('ativo');
    btn.classList.remove('ativo-filtro');
    btn.title = "Ordenar de A a Z";
  }
}

// Renderizar Aba "Montar Lista" (Estrutura idêntica ao modelo da Lista de Compra, sem preços, item não vai pro final)
function renderizarDespensa() {
  const container = document.getElementById('despensa-grid-container');
  if (!container) return;
  if (typeof fecharPopoverFavoritoLongPress === 'function') {
    fecharPopoverFavoritoLongPress();
  }
  container.innerHTML = '';

  atualizarAbasCategoriasInteligente();
  if (typeof atualizarContadorCatalogoLimpoDespensa === 'function') {
    atualizarContadorCatalogoLimpoDespensa();
  }

  const badgeTotal = document.getElementById('despensa-contador-badge');

  // 1. Filtragem por Categoria ou Favoritos (excluindo itens na lixeira do Admin)
  const setExcluidos = new Set((AppState.itensExcluidos || []).map(n => String(n).toLowerCase().trim()));
  let itensExibir = AppState.catalogo.filter(p => !setExcluidos.has((p.nome || '').toLowerCase().trim()));
  if (categoriaAtivaDespensa === 'favoritos') {
    itensExibir = itensExibir.filter(p => !!p.favorito);
  } else if (categoriaAtivaDespensa !== 'todas') {
    itensExibir = itensExibir.filter(p => (p.categoria || '') === categoriaAtivaDespensa);
  }

  // 2. Filtragem por Termo de Busca
  if (termoBuscaDespensa) {
    itensExibir = itensExibir.filter(p => {
      const nomeNorm = p.nome.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
      const catNorm = (p.categoria || '').toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
      return nomeNorm.includes(termoBuscaDespensa) || catNorm.includes(termoBuscaDespensa);
    });
  }

  // 3. Ordenação Alfabética A-Z (se ativada pelo usuário)
  if (ordemAlfabeticaDespensa) {
    itensExibir = [...itensExibir].sort((a, b) => 
      a.nome.localeCompare(b.nome, 'pt-BR', { sensitivity: 'base' })
    );
  }

  if (badgeTotal) {
    badgeTotal.textContent = `${itensExibir.length} de ${AppState.catalogo.length} itens`;
  }

  if (itensExibir.length === 0) {
    const inputTopo = document.getElementById('input-novo-item');
    const valorDigitado = inputTopo ? inputTopo.value.trim() : termoBuscaDespensa;
    const msgVazio = categoriaAtivaDespensa === 'favoritos'
      ? 'Você ainda não marcou nenhum produto como favorito. Clique na estrelinha ⭐ ao lado dos itens para torná-los favoritos!'
      : (valorDigitado ? `Nenhum produto encontrado com "<strong>${valorDigitado}</strong>".` : 'Nenhum produto nesta categoria.');
    container.innerHTML = `
      <div style="text-align: center; padding: 25px 15px; background: white; border-radius: 12px; border: 1px dashed var(--border);">
        <p style="color: var(--text-muted); font-size: 0.88rem; margin-bottom: 8px;">
          ${msgVazio}
        </p>
        ${valorDigitado ? `<button class="btn-adicionar-topo" style="margin: 0 auto; display: inline-flex; align-items: center; gap: 4px;" onclick="adicionarItemRapido()">➕ Cadastrar "${valorDigitado}" no Catálogo</button>` : ''}
      </div>
    `;
    return;
  }

// Conjunto de categorias que estão com o filtro de favoritos ativo
let categoriasFiltroFavoritos = new Set();

function alternarFiltroFavoritosCategoria(categoria, event) {
  if (event && event.stopPropagation) event.stopPropagation();

  if (categoriasFiltroFavoritos.has(categoria)) {
    categoriasFiltroFavoritos.delete(categoria);
    mostrarNotificacaoToast(`🌐 Exibindo todos os produtos de ${categoria}`);
  } else {
    categoriasFiltroFavoritos.add(categoria);
    const qtdFavs = AppState.catalogo.filter(p => (p.categoria || 'Diversos') === categoria && p.favorito).length;
    if (qtdFavs === 0) {
      mostrarNotificacaoToast(`⭐ Nenhum favorito marcado em ${categoria}. Clique na estrelinha ao lado dos itens para favoritar.`);
    } else {
      mostrarNotificacaoToast(`⭐ Exibindo ${qtdFavs} ${qtdFavs === 1 ? 'favorito' : 'favoritos'} de ${categoria}`);
    }
  }

  if (AppState.abaAtiva === 'despensa') {
    renderizarDespensa();
  } else {
    renderizarListaCompras();
  }
}

  // Agrupar itens por Categoria (Modelo idêntico à Lista de Compra)
  const grupos = {};
  itensExibir.forEach((item) => {
    const cat = item.categoria || 'Diversos';
    if (!grupos[cat]) grupos[cat] = [];
    grupos[cat].push(item);
  });

  for (const [categoria, itensOriginais] of Object.entries(grupos)) {
    const filtrandoFavCat = categoriasFiltroFavoritos.has(categoria);
    let itens = itensOriginais;
    if (filtrandoFavCat) {
      itens = itensOriginais.filter(p => !!p.favorito);
    }

    const grupoDiv = document.createElement('div');
    grupoDiv.className = 'categoria-grupo';

    let htmlItens = '';
    const nomesResumidosVistos = new Set();
    let itensVisiveisContador = 0;

    if (filtrandoFavCat && itens.length === 0) {
      htmlItens = `
        <div style="padding: 8px 12px; margin: 3px 0; background: #FFFBEB; border: 1px dashed #FDE68A; border-radius: 6px; font-size: 0.76rem; color: #B45309; display: flex; align-items: center; justify-content: space-between; gap: 8px;">
          <span>Nenhum favorito marcado em <strong>${categoria}</strong>. Clique na estrelinha ⭐ dos itens para favoritar.</span>
          <button type="button" class="btn-step" style="padding: 2px 8px; font-size: 0.72rem; width: auto; height: auto; white-space: nowrap;" onclick="alternarFiltroFavoritosCategoria('${categoria}', event)">Ver Todos</button>
        </div>
      `;
    } else {
      const isAdmin = ehUsuarioAdmin();
      itens.forEach(prod => {
        let nomeExibicao = (typeof obterNomeResumido === 'function') ? obterNomeResumido(prod.nome) : prod.nome;
        if (AppState.modoResumido) {
          const chaveDeduplicacao = nomeExibicao.toLowerCase().trim();
          if (nomesResumidosVistos.has(chaveDeduplicacao)) {
            // No modo resumido, variedades com o mesmo nome resumido não são exibidas ("só exibe a primeira")
            return;
          }
          nomesResumidosVistos.add(chaveDeduplicacao);
        }
        const nomeExibicaoTruncado = truncarNome18Caracteres(nomeExibicao);
        itensVisiveisContador++;

        const chaveIcone = prod.icone || detectarChaveIcone(prod.nome);
        const iconeSvg = obterIcone2D(prod.nome, chaveIcone);

        // Verifica se está selecionado para a Lista de Compra
        const estaNaLista = !!prod.selecionado;
        const ehFavorito = !!prod.favorito;
        const qtde = prod.qtde || 1;
        const isDespensaPendente = (String(despensaPendenteDesmarcarId) === String(prod.id));
        const classeNaLista = estaNaLista ? 'na-lista-montar' : '';
        const classePendenteDesp = isDespensaPendente ? 'pendente-desmarcar' : '';
        const marcadoExcluirLote = typeof itensSelecionadosExclusaoLote !== 'undefined' && itensSelecionadosExclusaoLote.has(String(prod.id));
        const classeMarcadoLote = marcadoExcluirLote ? 'marcado-excluir-lote' : '';

        htmlItens += `
          <div class="item-card ${classeNaLista} ${classePendenteDesp} ${classeMarcadoLote}" id="card-despensa-${prod.id}"
               data-prod-id="${prod.id}"
               onclick="aoClicarCardDespensa('${prod.id}', event)"
               oncontextmenu="aoAbrirMenuContextoCardDespensa('${prod.id}', event)"
               title="${estaNaLista ? 'Na Lista de Compra (Toque rápido para desmarcar)' : 'Toque rápido (até 0,4s) para adicionar'} • Segure 0,5s para favoritar"
               style="cursor: pointer;">

            <!-- Coluna de Quantidade editável na frente do nome -->
            <div class="contador-qtde" style="margin-right: 2px; ${estaNaLista ? '' : 'opacity: 0.5;'}" onclick="event.stopPropagation()">
              <button type="button" class="qtde-num-slider" id="qtde-montar-${prod.id}" data-prod-id="${prod.id}"
                      onpointerdown="iniciarSliderQtdeMontar('${prod.id}', this, event)"
                      onclick="event.stopPropagation()"
                      title="Toque para ajustar a quantidade (arraste para a direita para aumentar)">${qtde}</button>
            </div>

            <div class="item-corpo">
              <div class="item-linha-nome">
                ${AppState.exibirFavoritoCard !== false ? `
                  <button class="btn-favorito-item ${ehFavorito ? 'ativo' : ''}" id="btn-fav-despensa-${prod.id}"
                          title="${ehFavorito ? 'Remover dos favoritos' : 'Tornar favorito'}"
                          onclick="event.stopPropagation(); alternarFavoritoItem('${prod.id}', event)">
                    <svg width="13" height="13" viewBox="0 0 24 24" fill="${ehFavorito ? '#F59E0B' : 'none'}" stroke="${ehFavorito ? '#D97706' : '#94A3B8'}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
                    </svg>
                  </button>
                ` : ''}
                <span class="item-nome" title="${escapeHtml(prod.nome)}">${escapeHtml(nomeExibicaoTruncado)}</span>
                <button type="button" class="btn-marca-criar-lista ${prod.marca ? 'com-marca' : ''}"
                        onclick="event.stopPropagation(); alterarMarcaItem('${prod.id}', this, event)"
                        title="${prod.marca ? 'Marca escolhida: ' + escapeHtml(prod.marca) + ' (Clique para alterar)' : 'Escolher marca'}">
                  ${escapeHtml(prod.marca || 'MARCA')}
                </button>
                ${isAdmin ? `
                  <input type="checkbox" class="check-lote-excluir-admin" id="check-lote-excluir-${prod.id}"
                         ${marcadoExcluirLote ? 'checked' : ''}
                         title="Marcar produto para deletar em lote (Admin Irandy)"
                         onclick="event.stopPropagation(); alternarSelecaoLoteExclusaoDespensa('${prod.id}', this)" />
                ` : ''}
                <button class="btn-editar-despensa" title="Editar este produto" onclick="event.stopPropagation(); abrirModalEditarNomeDespensa('${prod.id}', event)">
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#10B981" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">
                    <path d="M12 20h9"></path>
                    <path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"></path>
                  </svg>
                </button>
                ${isAdmin ? `
                  <button class="btn-excluir-despensa-admin" title="Excluir produto do catálogo (Admin Irandy)" onclick="event.stopPropagation(); excluirItemDespensaDireto('${prod.id}', true)">✕</button>
                ` : ''}
                ${isDespensaPendente ? '<span class="badge-confirmar-desmarcar" title="Clique mais uma vez para desmarcar">⚠️ Toque novamente para desmarcar</span>' : ''}
              </div>
            </div>
          </div>
        `;
      });
    }

    const totalEscolhidoCat = itens.filter(p => p.selecionado).reduce((acc, p) => {
      const precoP = Number(p.precoMedioDF) || Number(p.ultimoPreco) || Number(p.preco) || 10;
      return acc + (p.qtde || 1) * precoP;
    }, 0);
    const temEscolhido = totalEscolhidoCat > 0;
    const catChave = sanitizarChaveId(categoria);
    const qtdExibida = filtrandoFavCat ? itensVisiveisContador : itensOriginais.length;

    grupoDiv.innerHTML = `
      <div class="categoria-titulo">
        <div class="categoria-titulo-info">
          <span>${categoria}</span>
          <span class="categoria-qtd-badge" style="font-size: 0.8rem; font-weight: 500; opacity: 0.85;">(${qtdExibida} ${qtdExibida === 1 ? 'item' : 'itens'}${filtrandoFavCat ? ' favoritos' : ''})</span>
        </div>
        <div class="balao-total-categoria ${temEscolhido ? '' : 'vazio'}" id="balao-total-despensa-${catChave}" title="Total Selecionado">
          <span class="balao-valor">${formatarMoeda(totalEscolhidoCat)}</span>
        </div>
      </div>
      <div class="itens-lista">${htmlItens}</div>
    `;

    container.appendChild(grupoDiv);
  }
  if (typeof atualizarBotaoDeletarLoteHeader === 'function') {
    atualizarBotaoDeletarLoteHeader();
  }
  atualizarAlturaPainelCongeladoCSS();
}

// Alterna o status de favorito de um item do catálogo (Estrelinha)
function alternarFavoritoItem(produtoId, event) {
  if (event && event.stopPropagation) event.stopPropagation();

  let prod = AppState.catalogo.find(p => String(p.id) === String(produtoId));
  const itemLista = AppState.listaAtiva.find(p => String(p.id) === String(produtoId) || String(p.catalogoId) === String(produtoId));

  if (!prod && itemLista) {
    prod = AppState.catalogo.find(p => String(p.id) === String(itemLista.catalogoId) || (p.nome || '').toLowerCase().trim() === (itemLista.nome || '').toLowerCase().trim());
  }

  const novoStatus = prod ? !prod.favorito : (itemLista ? !itemLista.favorito : true);

  if (prod) prod.favorito = novoStatus;
  if (itemLista) itemLista.favorito = novoStatus;

  salvarEstado(true);

  // Atualiza visual dos botões de estrelinha instantaneamente (despensa e lista)
  const idChave = prod ? prod.id : produtoId;
  const idsParaAtualizar = [
    `btn-fav-despensa-${idChave}`,
    `btn-fav-lista-${idChave}`,
    `btn-fav-despensa-${produtoId}`,
    `btn-fav-lista-${produtoId}`
  ];

  idsParaAtualizar.forEach(idBtn => {
    const btnFav = document.getElementById(idBtn);
    if (btnFav) {
      btnFav.classList.toggle('ativo', novoStatus);
      btnFav.title = novoStatus ? 'Remover dos favoritos' : 'Tornar favorito';
      const svg = btnFav.querySelector('svg');
      if (svg) {
        svg.setAttribute('fill', novoStatus ? '#F59E0B' : 'none');
        svg.setAttribute('stroke', novoStatus ? '#D97706' : '#94A3B8');
      }
    }
  });

  // Se a aba selecionada for Favoritos, re-renderiza para atualizar a lista
  if (categoriaAtivaDespensa === 'favoritos' || AppState.filtroCategoria === 'favoritos') {
    renderizarDespensa();
    if (AppState.abaAtiva === 'lista') renderizarListaCompras();
  }

  const nomeProd = (prod && prod.nome) || (itemLista && itemLista.nome) || 'Produto';
  const nomeReduz = (typeof obterNomeResumido === 'function') ? obterNomeResumido(nomeProd) : nomeProd;
  mostrarNotificacaoToast(novoStatus ? `⭐ "${nomeReduz}" favoritado!` : `☆ "${nomeReduz}" removido dos favoritos.`);
}

// =========================================================================
// MONTAR LISTA: SEGURAR 0,5s ABRE ÍCONE FAVORITO | CLIQUE ATÉ 0,4s ADICIONA
// =========================================================================
const DESPENSA_MAX_CLICK_MS = 400;
const DESPENSA_LONG_PRESS_FAV_MS = 500;

let estadoPressDespensa = null;
let bloquearClickDespensaAte = 0;
let ultimoPointerTouchDespensaTs = 0;
let popoverFavoritoLongPressState = { el: null, cardEl: null, prodId: null };

function fecharPopoverFavoritoLongPress() {
  if (popoverFavoritoLongPressState.el) {
    popoverFavoritoLongPressState.el.remove();
    popoverFavoritoLongPressState.el = null;
  }
  if (popoverFavoritoLongPressState.cardEl) {
    popoverFavoritoLongPressState.cardEl.classList.remove('card-alvo-favorito-lp');
    popoverFavoritoLongPressState.cardEl = null;
  }
  popoverFavoritoLongPressState.prodId = null;
}

function executarFavoritoLongPress(prodId, event) {
  if (event) {
    event.stopPropagation();
    event.preventDefault();
  }
  bloquearClickDespensaAte = Date.now() + 450;
  alternarFavoritoItem(prodId, event);
  fecharPopoverFavoritoLongPress();
}

function executarEditarLongPress(prodId, event) {
  if (event) {
    event.stopPropagation();
    event.preventDefault();
  }
  bloquearClickDespensaAte = Date.now() + 450;
  fecharPopoverFavoritoLongPress();
  abrirModalEditarNomeDespensa(prodId, event);
}

function executarFavoritoLoteLongPress(idsAlvo, novoStatus, event) {
  if (event) {
    event.stopPropagation();
    event.preventDefault();
  }
  bloquearClickDespensaAte = Date.now() + 450;
  fecharPopoverFavoritoLongPress();

  if (!Array.isArray(idsAlvo) || idsAlvo.length === 0) return;

  let alterados = 0;
  idsAlvo.forEach(rawId => {
    const idStr = String(rawId);
    const prod = AppState.catalogo.find(p => String(p.id) === idStr);
    const itemLista = AppState.listaAtiva.find(p => String(p.id) === idStr || String(p.catalogoId) === idStr);
    if (prod) {
      prod.favorito = !!novoStatus;
      alterados++;
    }
    if (itemLista) {
      itemLista.favorito = !!novoStatus;
    }

    [`btn-fav-despensa-${idStr}`, `btn-fav-lista-${idStr}`].forEach(idBtn => {
      const btnFav = document.getElementById(idBtn);
      if (btnFav) {
        btnFav.classList.toggle('ativo', !!novoStatus);
        btnFav.title = novoStatus ? 'Remover dos favoritos' : 'Tornar favorito';
        const svg = btnFav.querySelector('svg');
        if (svg) {
          svg.setAttribute('fill', novoStatus ? '#F59E0B' : 'none');
          svg.setAttribute('stroke', novoStatus ? '#D97706' : '#94A3B8');
        }
      }
    });
  });

  salvarEstado(true);
  alternarModoSelecaoMultiplaDespensa(false);

  if (categoriaAtivaDespensa === 'favoritos' || AppState.filtroCategoria === 'favoritos') {
    renderizarDespensa();
    if (AppState.abaAtiva === 'lista') renderizarListaCompras();
  }

  const label = alterados === 1 ? '1 produto' : `${alterados} produtos`;
  mostrarNotificacaoToast(novoStatus ? `⭐ ${label} favoritado${alterados === 1 ? '' : 's'}!` : `☆ ${label} removido${alterados === 1 ? '' : 's'} dos favoritos.`);
}

function executarDeletarLoteLongPress(event) {
  if (event) {
    event.stopPropagation();
    event.preventDefault();
  }
  bloquearClickDespensaAte = Date.now() + 450;
  fecharPopoverFavoritoLongPress();
  excluirItensSelecionadosLoteDespensa();
}

function animarCliqueBotaoTopoDespensa(btnEl) {
  if (!btnEl) return;
  if (btnEl._timerAmareloTopo) {
    clearTimeout(btnEl._timerAmareloTopo);
    btnEl._timerAmareloTopo = null;
  }
  btnEl.classList.remove('clicado-amarelo-vibrar');
  void btnEl.offsetWidth;
  btnEl.classList.add('clicado-amarelo-vibrar');
  if (typeof navigator !== 'undefined' && typeof navigator.vibrate === 'function') {
    try { navigator.vibrate(25); } catch (e) {}
  }
  btnEl._timerAmareloTopo = setTimeout(() => {
    btnEl.classList.remove('clicado-amarelo-vibrar');
    btnEl._timerAmareloTopo = null;
  }, 1000);
}

function aoClicarAddComprasTopo(btnEl, event) {
  if (event) event.stopPropagation();
  animarCliqueBotaoTopoDespensa(btnEl);

  const idsSelecionados = Array.from(itensSelecionadosExclusaoLote);
  if (idsSelecionados.length === 0) {
    mostrarNotificacaoToast('🛒 Marque a caixinha no topo e selecione os cards para adicionar às compras!');
    return;
  }

  executarAdicionarCompraLongPress(idsSelecionados, true, event);
}

function aoClicarSalvarListaTopo(btnEl, event) {
  if (event) event.stopPropagation();
  animarCliqueBotaoTopoDespensa(btnEl);
  setTimeout(() => {
    abrirModalPresets(true);
  }, 240);
}

function executarAdicionarCompraLongPress(idsAlvo, adicionar, event) {
  if (event) {
    event.stopPropagation();
    event.preventDefault();
  }
  bloquearClickDespensaAte = Date.now() + 450;
  fecharPopoverFavoritoLongPress();

  if (!Array.isArray(idsAlvo) || idsAlvo.length === 0) return;

  const nomesAlterados = [];
  idsAlvo.forEach(rawId => {
    const prod = AppState.catalogo.find(p => String(p.id) === String(rawId));
    if (!prod) return;

    if (adicionar) {
      if (!prod.selecionado) {
        prod.selecionado = true;
        prod.comprado = false;
        prod.precoRegistradoMercado = 0;
        prod.adicionadoPor = AppState.usuarioAtivo || 'Irandy';
        prod.adicionadoEm = Date.now();
        prod.novoPedidoCasa = true;
        const chaveIcone = prod.icone || detectarChaveIcone(prod.nome);
        const precoPadrao = prod.precoMedioDF || (prod.ultimoPreco > 0 ? prod.ultimoPreco : (COTACOES_DF[chaveIcone] ? COTACOES_DF[chaveIcone].atacadao : 10.0));
        if (!prod.preco) prod.preco = precoPadrao;
        if (!prod.ultimoPreco) prod.ultimoPreco = precoPadrao;
        if (!prod.qtde) prod.qtde = 1;
        registrarTimestampModificacaoItem(prod.id);
        nomesAlterados.push(prod.nome);
      }
    } else {
      if (prod.selecionado) {
        prod.selecionado = false;
        prod.comprado = false;
        prod.novoPedidoCasa = false;
        registrarTimestampModificacaoItem(prod.id);
        nomesAlterados.push(prod.nome);
      }
    }
  });

  if (nomesAlterados.length > 0) {
    sincronizarListaAtivaComCatalogo();
    registrarEventoSincronizacao(adicionar ? 'adicionado' : 'desistiu', nomesAlterados);
    salvarEstado(true);
  }

  if (modoSelecaoMultiplaDespensa) {
    alternarModoSelecaoMultiplaDespensa(false);
  }

  renderizarDespensa();
  renderizarListaCompras();
  atualizarCardResumo();
  atualizarContadorSidebarMontar();

  const qtd = nomesAlterados.length || idsAlvo.length;
  const label = qtd === 1 ? '1 produto' : `${qtd} produtos`;
  mostrarNotificacaoToast(adicionar
    ? `🛒 ${label} adicionado${qtd === 1 ? '' : 's'} à compra!`
    : `🛒 ${label} removido${qtd === 1 ? '' : 's'} da compra.`);
}

function abrirIconeFavoritoLongPress(cardEl, prodId) {
  fecharPopoverFavoritoLongPress();
  if (!cardEl || !prodId) return;

  const prod = AppState.catalogo.find(p => String(p.id) === String(prodId));
  if (!prod) return;

  const isAdmin = ehUsuarioAdmin();
  const emModoMultiplo = !!modoSelecaoMultiplaDespensa;

  // No modo de seleção múltipla, garante que haja pelo menos 1 item selecionado
  if (emModoMultiplo && itensSelecionadosExclusaoLote.size === 0) {
    alternarSelecaoLoteExclusaoDespensa(prodId, null);
  }

  const idsAlvo = emModoMultiplo ? Array.from(itensSelecionadosExclusaoLote) : [String(prodId)];
  const qtdAlvo = idsAlvo.length;
  const maisDeUmSelecionado = emModoMultiplo && qtdAlvo > 1;

  const todosJaFavoritos = idsAlvo.every(id => {
    const p = AppState.catalogo.find(c => String(c.id) === String(id));
    return p && !!p.favorito;
  });

  const todosJaNaCompra = idsAlvo.every(id => {
    const p = AppState.catalogo.find(c => String(c.id) === String(id));
    return p && !!p.selecionado;
  });

  cardEl.classList.add('card-alvo-favorito-lp');

  const sufixoQtd = emModoMultiplo && qtdAlvo > 1 ? ` (${qtdAlvo})` : '';
  const textoFav = todosJaFavoritos ? `Desfavoritar${sufixoQtd}` : `Favoritar${sufixoQtd}`;
  const textoCompra = todosJaNaCompra ? `Remover da compra${sufixoQtd}` : `Adicionar à compra${sufixoQtd}`;

  const popover = document.createElement('div');
  popover.id = 'popover-favorito-longpress';
  popover.className = `popover-favorito-longpress ${todosJaFavoritos ? 'ja-favorito' : ''}`;
  popover.innerHTML = `
    <button type="button" class="btn-popover-compra-acao ${todosJaNaCompra ? 'ativo' : ''}"
            title="${todosJaNaCompra ? 'Remover da lista de compras' : 'Adicionar à lista de compras'}">
      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round">
        <circle cx="9" cy="21" r="1"></circle>
        <circle cx="20" cy="21" r="1"></circle>
        <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>
      </svg>
      <span>${textoCompra}</span>
    </button>
    <button type="button" class="btn-popover-favorito-acao ${todosJaFavoritos ? 'ativo' : ''}"
            title="${todosJaFavoritos ? 'Remover dos favoritos' : 'Tornar favorito'}">
      <svg width="17" height="17" viewBox="0 0 24 24" fill="${todosJaFavoritos ? '#F59E0B' : 'none'}" stroke="${todosJaFavoritos ? '#D97706' : '#F59E0B'}" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
        <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
      </svg>
      <span>${textoFav}</span>
    </button>
    ${!maisDeUmSelecionado ? `
      <button type="button" class="btn-popover-editar-acao" title="Editar produto e categoria">
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#10B981" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">
          <path d="M12 20h9"></path>
          <path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"></path>
        </svg>
        <span>Editar</span>
      </button>
    ` : ''}
    ${emModoMultiplo && isAdmin ? `
      <button type="button" class="btn-popover-deletar-acao" title="Deletar ${qtdAlvo === 1 ? 'este produto' : 'todos os ' + qtdAlvo + ' produtos selecionados'} do catálogo">
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#F87171" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
          <polyline points="3 6 5 6 21 6"></polyline>
          <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
        </svg>
        <span>Deletar${sufixoQtd}</span>
      </button>
    ` : ''}
    <button type="button" class="btn-popover-favorito-fechar" title="Fechar">✕</button>
  `;

  popover.addEventListener('pointerdown', (e) => {
    e.stopPropagation();
  });

  const btnCompra = popover.querySelector('.btn-popover-compra-acao');
  if (btnCompra) {
    btnCompra.addEventListener('click', (e) => {
      executarAdicionarCompraLongPress(idsAlvo, !todosJaNaCompra, e);
    });
  }
  const btnAcao = popover.querySelector('.btn-popover-favorito-acao');
  if (btnAcao) {
    btnAcao.addEventListener('click', (e) => {
      if (emModoMultiplo) {
        executarFavoritoLoteLongPress(idsAlvo, !todosJaFavoritos, e);
      } else {
        executarFavoritoLongPress(prodId, e);
      }
    });
  }
  const btnEditar = popover.querySelector('.btn-popover-editar-acao');
  if (btnEditar) {
    btnEditar.addEventListener('click', (e) => {
      const idEditar = idsAlvo[0] || prodId;
      if (emModoMultiplo) alternarModoSelecaoMultiplaDespensa(false);
      executarEditarLongPress(idEditar, e);
    });
  }
  const btnDeletar = popover.querySelector('.btn-popover-deletar-acao');
  if (btnDeletar) {
    btnDeletar.addEventListener('click', (e) => executarDeletarLoteLongPress(e));
  }
  const btnFechar = popover.querySelector('.btn-popover-favorito-fechar');
  if (btnFechar) {
    btnFechar.addEventListener('click', (e) => {
      e.stopPropagation();
      e.preventDefault();
      bloquearClickDespensaAte = Date.now() + 350;
      fecharPopoverFavoritoLongPress();
    });
  }

  document.body.appendChild(popover);

  // Posiciona o ícone flutuante centralizado acima do card (ou abaixo se estiver muito no topo)
  const rect = cardEl.getBoundingClientRect();
  const popRect = popover.getBoundingClientRect();
  const margem = 10;
  let left = rect.left + (rect.width / 2) - (popRect.width / 2);
  left = Math.max(margem, Math.min(left, window.innerWidth - popRect.width - margem));

  let top = rect.top - popRect.height - 8;
  if (top < 64) {
    top = rect.bottom + 8;
    popover.classList.add('posicao-abaixo');
  }

  popover.style.left = `${Math.round(left)}px`;
  popover.style.top = `${Math.round(top)}px`;

  requestAnimationFrame(() => {
    popover.classList.add('visivel');
  });

  popoverFavoritoLongPressState = { el: popover, cardEl, prodId };
}

function aoClicarCardDespensa(produtoId, event) {
  if (houveArrastoRecente) return;
  if (Date.now() < bloquearClickDespensaAte) {
    if (event) {
      event.preventDefault();
      event.stopPropagation();
    }
    return;
  }
  if (popoverFavoritoLongPressState.el) {
    fecharPopoverFavoritoLongPress();
    if (event) {
      event.preventDefault();
      event.stopPropagation();
    }
    return;
  }
  if (modoSelecaoMultiplaDespensa) {
    if (event) event.stopPropagation();
    alternarSelecaoLoteExclusaoDespensa(produtoId, null);
    return;
  }
  alternarItemDespensaEmTempoReal(produtoId, event);
}

function aoAbrirMenuContextoCardDespensa(produtoId, event) {
  if (event) event.preventDefault();
  const ehTouchRecente = (Date.now() - ultimoPointerTouchDespensaTs) < 1800;
  if (ehTouchRecente || (estadoPressDespensa && estadoPressDespensa.ativo)) {
    return;
  }
  abrirModalEditarNomeDespensa(produtoId, event);
}

function inicializarLongPressFavoritoDespensa() {
  const container = document.getElementById('despensa-grid-container');
  if (!container || container._longPressFavoritoInit) return;
  container._longPressFavoritoInit = true;

  const seletoresIgnorados = 'button, input, select, a, .contador-qtde, .btn-favorito-item, .btn-editar-despensa, .btn-excluir-despensa-admin, .check-lote-excluir-admin, .popover-favorito-longpress';

  function cancelarPressAtual(bloquearClickSeNecessario) {
    if (!estadoPressDespensa) return;
    if (estadoPressDespensa.timerLongPress) {
      clearTimeout(estadoPressDespensa.timerLongPress);
      estadoPressDespensa.timerLongPress = null;
    }
    if (estadoPressDespensa.timerVisual) {
      clearTimeout(estadoPressDespensa.timerVisual);
      estadoPressDespensa.timerVisual = null;
    }
    if (estadoPressDespensa.cardEl) {
      estadoPressDespensa.cardEl.classList.remove('card-segurando-favorito');
    }
    if (bloquearClickSeNecessario) {
      bloquearClickDespensaAte = Date.now() + 500;
    }
    estadoPressDespensa = null;
  }

  container.addEventListener('pointerdown', (e) => {
    if (e.pointerType === 'touch') {
      ultimoPointerTouchDespensaTs = Date.now();
    }
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    if (e.target.closest(seletoresIgnorados)) return;

    // Se já houver um popover de favorito aberto, fechar ao tocar fora e não acionar o card
    if (popoverFavoritoLongPressState.el) {
      fecharPopoverFavoritoLongPress();
      bloquearClickDespensaAte = Date.now() + 450;
      return;
    }

    const cardEl = e.target.closest('.item-card');
    if (!cardEl) return;
    const prodId = cardEl.getAttribute('data-prod-id') || (cardEl.id ? cardEl.id.replace('card-despensa-', '') : null);
    if (!prodId) return;

    cancelarPressAtual(false);

    const estado = {
      ativo: true,
      pointerId: e.pointerId,
      cardEl,
      prodId,
      startX: e.clientX,
      startY: e.clientY,
      startTime: performance.now(),
      movido: false,
      longPressDisparado: false,
      timerVisual: null,
      timerLongPress: null
    };

    // Feedback sutil após 180ms segurando (sem piscar em cliques rápidos)
    estado.timerVisual = setTimeout(() => {
      if (estadoPressDespensa === estado && !estado.movido && !estado.longPressDisparado) {
        cardEl.classList.add('card-segurando-favorito');
      }
    }, 180);

    // 0,5s segurando -> abre o ícone para tornar favorito imediatamente
    estado.timerLongPress = setTimeout(() => {
      if (estadoPressDespensa !== estado || estado.movido) return;
      estado.longPressDisparado = true;
      cardEl.classList.remove('card-segurando-favorito');
      bloquearClickDespensaAte = Date.now() + 1000;
      if (typeof navigator !== 'undefined' && typeof navigator.vibrate === 'function') {
        try { navigator.vibrate(22); } catch (err) {}
      }
      abrirIconeFavoritoLongPress(cardEl, prodId);
    }, DESPENSA_LONG_PRESS_FAV_MS);

    estadoPressDespensa = estado;
  });

  window.addEventListener('pointermove', (e) => {
    if (!estadoPressDespensa || estadoPressDespensa.pointerId !== e.pointerId) return;
    const dx = e.clientX - estadoPressDespensa.startX;
    const dy = e.clientY - estadoPressDespensa.startY;
    if (Math.hypot(dx, dy) > 12) {
      estadoPressDespensa.movido = true;
      cancelarPressAtual(false);
    }
  }, { passive: true });

  function aoSoltarPointer(e) {
    if (!estadoPressDespensa || estadoPressDespensa.pointerId !== e.pointerId) return;
    const estado = estadoPressDespensa;
    const duracaoMs = performance.now() - estado.startTime;

    if (estado.timerLongPress) clearTimeout(estado.timerLongPress);
    if (estado.timerVisual) clearTimeout(estado.timerVisual);
    if (estado.cardEl) estado.cardEl.classList.remove('card-segurando-favorito');

    // Regra exata:
    // - Se abriu o favorito (>= 0,5s): tirou o dedo -> NÃO adiciona
    // - Se segurou mais que 0,4s (> 400ms): NÃO adiciona
    // - Só adiciona se segurou no máximo 0,4s (<= 400ms) e não arrastou
    if (estado.longPressDisparado || duracaoMs > DESPENSA_MAX_CLICK_MS || estado.movido) {
      bloquearClickDespensaAte = Date.now() + 550;
    }

    estadoPressDespensa = null;
  }

  window.addEventListener('pointerup', aoSoltarPointer);
  window.addEventListener('pointercancel', (e) => {
    if (!estadoPressDespensa || estadoPressDespensa.pointerId !== e.pointerId) return;
    cancelarPressAtual(false);
  });

  // Fechar popover ao tocar fora, rolar ou apertar ESC
  document.addEventListener('pointerdown', (e) => {
    if (!popoverFavoritoLongPressState.el) return;
    if (e.target.closest('#popover-favorito-longpress')) return;
    if (e.target.closest('#despensa-grid-container')) return; // já tratado acima
    fecharPopoverFavoritoLongPress();
  }, true);

  window.addEventListener('scroll', () => {
    if (popoverFavoritoLongPressState.el) {
      fecharPopoverFavoritoLongPress();
    }
  }, { passive: true });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && popoverFavoritoLongPressState.el) {
      fecharPopoverFavoritoLongPress();
    }
  });
}

let despensaPendenteDesmarcarId = null;
let timerDespensaPendenteDesmarcar = null;

function cancelarDespensaPendenteDesmarcar() {
  if (timerDespensaPendenteDesmarcar) {
    clearTimeout(timerDespensaPendenteDesmarcar);
    timerDespensaPendenteDesmarcar = null;
  }
  if (despensaPendenteDesmarcarId) {
    const cardEl = document.getElementById(`card-despensa-${despensaPendenteDesmarcarId}`);
    if (cardEl) {
      cardEl.classList.remove('pendente-desmarcar');
      const badgePendente = cardEl.querySelector('.badge-confirmar-desmarcar');
      if (badgePendente) badgePendente.remove();
    }
    despensaPendenteDesmarcarId = null;
  }
}

// Alterna em TEMPO REAL a inclusão ou remoção em Montar Lista (O item NÃO vai pro final)
// Lógica anti-toque acidental idêntica à de Compras: 1 clique para marcar; 2 cliques para desmarcar com aviso
function alternarItemDespensaEmTempoReal(produtoId, event) {
  if (houveArrastoRecente) return;
  if (event && event.stopPropagation) event.stopPropagation();

  const prod = AppState.catalogo.find(p => String(p.id) === String(produtoId));
  if (!prod) return;

  // CASO 1: O item AINDA NÃO está selecionado -> Adiciona imediatamente com 1 clique!
  if (!prod.selecionado) {
    cancelarDespensaPendenteDesmarcar();
    prod.selecionado = true;
    prod.comprado = false;
    prod.precoRegistradoMercado = 0;
    prod.adicionadoPor = AppState.usuarioAtivo || 'Irandy';
    prod.adicionadoEm = Date.now();
    prod.novoPedidoCasa = true;

    const chaveIcone = prod.icone || detectarChaveIcone(prod.nome);
    const precoPadrao = prod.precoMedioDF || (prod.ultimoPreco > 0 ? prod.ultimoPreco : (COTACOES_DF[chaveIcone] ? COTACOES_DF[chaveIcone].atacadao : 10.0));
    if (!prod.preco) prod.preco = precoPadrao;
    if (!prod.ultimoPreco) prod.ultimoPreco = precoPadrao;
    if (!prod.qtde) prod.qtde = 1;

    // Sincroniza estritamente com a Lista de Compras
    sincronizarListaAtivaComCatalogo();

    registrarEventoSincronizacao('adicionado', [prod.nome]);

    // Salva no LocalStorage e sincroniza na Nuvem imediatamente
    registrarTimestampModificacaoItem(prod.id);
    salvarEstado(true);

    // Atualiza diretamente o card no DOM
    const cardEl = document.getElementById(`card-despensa-${prod.id}`);
    if (cardEl) {
      const checkBtn = cardEl.querySelector('.item-check-btn');
      const contador = cardEl.querySelector('.contador-qtde');
      cardEl.classList.add('na-lista-montar');
      cardEl.classList.remove('pendente-desmarcar');
      const badgePendente = cardEl.querySelector('.badge-confirmar-desmarcar');
      if (badgePendente) badgePendente.remove();
      cardEl.title = 'Na Lista de Compra (Clique 2x para desmarcar) • Botão direito para editar';
      if (checkBtn) {
        checkBtn.textContent = '✓';
        checkBtn.classList.add('check-ativo');
      }
      if (contador) contador.style.opacity = '1';
    }

    atualizarBalaoTotalCategoria(prod.categoria || 'Diversos');
    renderizarListaCompras();
    atualizarCardResumo();
    return;
  }

  // CASO 2: O item JÁ ESTÁ SELECIONADO -> Exige 2 cliques (ou segundo clique em até 3s)
  if (String(despensaPendenteDesmarcarId) === String(produtoId)) {
    // Segundo clique confirmado (desistiu de comprar o item)!
    cancelarDespensaPendenteDesmarcar();
    prod.selecionado = false;
    prod.comprado = false;
    prod.novoPedidoCasa = false;

    registrarTimestampModificacaoItem(prod.id);
    registrarEventoSincronizacao('desistiu', [prod.nome]);
    sincronizarListaAtivaComCatalogo();
    salvarEstado(true);

    const cardEl = document.getElementById(`card-despensa-${prod.id}`);
    if (cardEl) {
      const checkBtn = cardEl.querySelector('.item-check-btn');
      const contador = cardEl.querySelector('.contador-qtde');
      cardEl.classList.remove('na-lista-montar');
      cardEl.classList.remove('pendente-desmarcar');
      const badgePendente = cardEl.querySelector('.badge-confirmar-desmarcar');
      if (badgePendente) badgePendente.remove();
      cardEl.title = 'Clique para marcar e adicionar à Lista de Compra • Botão direito para editar';
      if (checkBtn) {
        checkBtn.textContent = '';
        checkBtn.classList.remove('check-ativo');
      }
      if (contador) contador.style.opacity = '0.45';
    }

    atualizarBalaoTotalCategoria(prod.categoria || 'Diversos');
    renderizarListaCompras();
    atualizarCardResumo();
  } else {
    // Primeiro clique: entra em estado de aviso / confirmação!
    cancelarDespensaPendenteDesmarcar();
    despensaPendenteDesmarcarId = String(produtoId);

    const cardEl = document.getElementById(`card-despensa-${prod.id}`);
    if (cardEl) {
      cardEl.classList.add('pendente-desmarcar');
      const linhaNome = cardEl.querySelector('.item-linha-nome');
      if (linhaNome && !linhaNome.querySelector('.badge-confirmar-desmarcar')) {
        const badge = document.createElement('span');
        badge.className = 'badge-confirmar-desmarcar';
        badge.title = 'Clique mais uma vez para desmarcar';
        badge.textContent = '⚠️ Toque novamente para desmarcar';
        linhaNome.appendChild(badge);
      }
    }

    // Janela de 3 segundos para confirmar com o segundo clique
    timerDespensaPendenteDesmarcar = setTimeout(() => {
      cancelarDespensaPendenteDesmarcar();
    }, 3000);
  }
}

function alterarQuantidadeMontarLista(produtoId, delta, event) {
  if (event && event.stopPropagation) event.stopPropagation();

  const prod = AppState.catalogo.find(p => String(p.id) === String(produtoId));
  if (!prod) return;

  const qtdeEl = document.getElementById(`qtde-montar-${prod.id}`);
  let atual = prod.qtde || (qtdeEl ? parseInt(qtdeEl.value || qtdeEl.textContent, 10) : 1);
  if (isNaN(atual) || atual < 1) atual = 1;
  let novaQtde = atual + delta;
  if (novaQtde < 1) novaQtde = 1;

  prod.qtde = novaQtde;
  if (qtdeEl) {
    if (qtdeEl.tagName === 'INPUT') qtdeEl.value = novaQtde;
    else qtdeEl.textContent = novaQtde;
  }

  const itemNaLista = AppState.listaAtiva.find(it => String(it.id) === String(prod.id));
  if (itemNaLista) {
    itemNaLista.qtde = novaQtde;
  }

  salvarEstado(true);
  atualizarBalaoTotalCategoria(prod.categoria || 'Diversos');
  renderizarListaCompras();
  atualizarCardResumo();
}

function definirQuantidadeMontarLista(produtoId, novoValor, event) {
  if (event && event.stopPropagation) event.stopPropagation();

  const prod = AppState.catalogo.find(p => String(p.id) === String(produtoId));
  if (!prod) return;

  let val = parseInt(novoValor, 10);
  if (isNaN(val) || val < 1) val = 1;

  prod.qtde = val;
  const qtdeEl = document.getElementById(`qtde-montar-${prod.id}`);
  if (qtdeEl) {
    if (qtdeEl.tagName === 'INPUT') qtdeEl.value = val;
    else qtdeEl.textContent = val;
  }

  const itemNaLista = AppState.listaAtiva.find(it => String(it.id) === String(prod.id));
  if (itemNaLista) {
    itemNaLista.qtde = val;
  }

  salvarEstado(true);
  atualizarBalaoTotalCategoria(prod.categoria || 'Diversos');
  renderizarListaCompras();
  atualizarCardResumo();
}

// ===== SLIDER INTELIGENTE DE QUANTIDADE (Montar Lista) =====
// Toque no número abre um slider; arrastar para a direita aumenta.
// Escala inteligente: passos de 1 até 12, depois saltos em valores comuns de compra.
const ESCALA_SLIDER_QTDE = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 15, 18, 20, 24, 30, 36, 40, 48, 50, 60, 72, 100];
const PX_POR_PASSO_SLIDER_QTDE = 16;
let sliderQtdeState = null;   // popover aberto
let gestoQtdeState = null;    // gesto iniciado no número

function obterEscalaSliderQtde(valorAtual) {
  const escala = ESCALA_SLIDER_QTDE.slice();
  const v = parseInt(valorAtual, 10);
  if (!isNaN(v) && v >= 1 && !escala.includes(v)) {
    escala.push(v);
    escala.sort((a, b) => a - b);
  }
  return escala;
}

function obterInfoSliderQtde(contexto, id) {
  if (contexto === 'cr') {
    const idStr = String(id);
    const prod = (AppState.catalogo || []).find(p => String(p.id) === idStr);
    const sel = estadoCompraRapida.selecionadosTemp.get(idStr);
    const qtde = sel ? (sel.qtde || 1) : ((estadoCompraRapida.qtdesDigitadasPorId && estadoCompraRapida.qtdesDigitadasPorId.get(idStr)) || (prod && prod.qtdeCR) || 1);
    return { nome: prod ? (prod.nome || '') : '', qtde };
  }
  if (contexto === 'comprar') {
    const item = AppState.listaAtiva.find(i => String(i.id) === String(id));
    return item ? { nome: item.nome || '', qtde: item.qtde || 1 } : null;
  }
  const prod = AppState.catalogo.find(p => String(p.id) === String(id));
  return prod ? { nome: prod.nome || '', qtde: prod.qtde || 1 } : null;
}

function iniciarSliderQtdeMontar(produtoId, el, event, contexto = 'montar') {
  if (event) event.stopPropagation();
  if (event && event.pointerType === 'mouse' && event.button !== 0) return;
  if (!obterInfoSliderQtde(contexto, produtoId)) return;

  // Se já está aberto para este produto, apenas permite arrastar de novo
  const jaAbertoMesmo = sliderQtdeState && String(sliderQtdeState.prodId) === String(produtoId);
  if (sliderQtdeState && !jaAbertoMesmo) fecharSliderQtdeMontar();

  gestoQtdeState = {
    prodId: produtoId,
    el,
    pointerId: event ? event.pointerId : null,
    startX: event ? event.clientX : 0,
    startY: event ? event.clientY : 0,
    arrastando: false,
    indiceInicial: 0
  };

  const onMove = (e) => {
    if (!gestoQtdeState || (gestoQtdeState.pointerId !== null && e.pointerId !== gestoQtdeState.pointerId)) return;
    const dx = e.clientX - gestoQtdeState.startX;
    const dy = e.clientY - gestoQtdeState.startY;
    if (!gestoQtdeState.arrastando) {
      if (Math.abs(dx) > 6 && Math.abs(dx) > Math.abs(dy)) {
        gestoQtdeState.arrastando = true;
        try { el.setPointerCapture(e.pointerId); } catch (_) {}
        if (!sliderQtdeState) abrirSliderQtdeMontar(produtoId, el, contexto);
        gestoQtdeState.indiceInicial = sliderQtdeState ? sliderQtdeState.indice : 0;
        gestoQtdeState.startX = e.clientX;
        el.classList.add('arrastando');
      } else if (Math.abs(dy) > 10) {
        finalizarGesto(false);
      }
      return;
    }
    if (e.cancelable) e.preventDefault();
    const passos = Math.round((e.clientX - gestoQtdeState.startX) / PX_POR_PASSO_SLIDER_QTDE);
    aplicarIndiceSliderQtde(gestoQtdeState.indiceInicial + passos);
  };

  const onUp = (e) => {
    if (!gestoQtdeState) return;
    finalizarGesto(e.type === 'pointerup');
  };

  function finalizarGesto(foiToque) {
    const st = gestoQtdeState;
    gestoQtdeState = null;
    el.removeEventListener('pointermove', onMove);
    el.removeEventListener('pointerup', onUp);
    el.removeEventListener('pointercancel', onUp);
    el.classList.remove('arrastando');
    if (!st) return;
    if (st.arrastando) {
      commitSliderQtdeMontar();
    } else if (foiToque && !jaAbertoMesmo) {
      abrirSliderQtdeMontar(produtoId, el, contexto);
    } else if (foiToque && jaAbertoMesmo) {
      fecharSliderQtdeMontar();
    }
  }

  el.addEventListener('pointermove', onMove);
  el.addEventListener('pointerup', onUp);
  el.addEventListener('pointercancel', onUp);
}

function abrirSliderQtdeMontar(produtoId, anchorEl, contexto = 'montar') {
  const prod = obterInfoSliderQtde(contexto, produtoId);
  if (!prod) return;
  fecharSliderQtdeMontar();

  const qtdeAtual = prod.qtde || 1;
  const escala = obterEscalaSliderQtde(qtdeAtual);
  const indice = Math.max(0, escala.indexOf(qtdeAtual));

  const pop = document.createElement('div');
  pop.className = 'popover-slider-qtde';
  pop.innerHTML = `
    <div class="psq-topo">
      <span class="psq-nome">${escapeHtml(prod.nome || '')}</span>
      <span class="psq-valor">${qtdeAtual}</span>
    </div>
    <div class="psq-linha">
      <button type="button" class="psq-step" data-delta="-1" title="Diminuir">−</button>
      <input type="range" class="psq-range" min="0" max="${escala.length - 1}" step="1" value="${indice}" />
      <button type="button" class="psq-step" data-delta="1" title="Aumentar">+</button>
    </div>
    <div class="psq-atalhos">
      ${[1, 2, 3, 6, 12, 24].map(n => `<button type="button" class="psq-chip" data-valor="${n}">${n}</button>`).join('')}
      <button type="button" class="psq-ok">OK</button>
    </div>`;
  document.body.appendChild(pop);

  sliderQtdeState = { prodId: produtoId, contexto, anchorEl, pop, escala, indice, valor: qtdeAtual, timerCommit: null };

  const range = pop.querySelector('.psq-range');
  range.addEventListener('input', () => aplicarIndiceSliderQtde(parseInt(range.value, 10)));
  range.addEventListener('change', () => commitSliderQtdeMontar());
  pop.querySelectorAll('.psq-step').forEach(b => b.addEventListener('click', (e) => {
    e.stopPropagation();
    if (!sliderQtdeState) return;
    // Botões finos: +1/-1 real (não pula na escala)
    const novo = Math.max(1, sliderQtdeState.valor + parseInt(b.dataset.delta, 10));
    definirValorSliderQtde(novo);
    commitSliderQtdeMontar();
  }));
  pop.querySelectorAll('.psq-chip').forEach(b => b.addEventListener('click', (e) => {
    e.stopPropagation();
    definirValorSliderQtde(parseInt(b.dataset.valor, 10));
    commitSliderQtdeMontar();
  }));
  pop.querySelector('.psq-ok').addEventListener('click', (e) => { e.stopPropagation(); fecharSliderQtdeMontar(); });
  pop.addEventListener('pointerdown', (e) => e.stopPropagation());
  pop.addEventListener('click', (e) => e.stopPropagation());

  posicionarSliderQtdeMontar();
  atualizarDestaqueSliderQtde();
  anchorEl.classList.add('ativo');

  setTimeout(() => {
    document.addEventListener('pointerdown', fecharSliderQtdeAoTocarFora, true);
    window.addEventListener('resize', fecharSliderQtdeMontar);
    window.addEventListener('scroll', fecharSliderQtdeMontar, true);
    document.addEventListener('keydown', teclaSliderQtdeMontar);
  }, 0);
}

function posicionarSliderQtdeMontar() {
  if (!sliderQtdeState) return;
  const { pop, anchorEl } = sliderQtdeState;
  const r = anchorEl.getBoundingClientRect();
  const vw = window.innerWidth, vh = window.innerHeight;
  const w = pop.offsetWidth, h = pop.offsetHeight;
  let left = r.left - 8;
  left = Math.max(8, Math.min(left, vw - w - 8));
  let top = r.bottom + 6;
  if (top + h > vh - 70) top = r.top - h - 6; // abre para cima se faltar espaço (barra inferior)
  top = Math.max(8, top);
  pop.style.left = `${left}px`;
  pop.style.top = `${top}px`;
}

function definirValorSliderQtde(valor) {
  if (!sliderQtdeState) return;
  let escala = sliderQtdeState.escala;
  if (!escala.includes(valor)) {
    escala = obterEscalaSliderQtde(valor);
    sliderQtdeState.escala = escala;
    const range = sliderQtdeState.pop.querySelector('.psq-range');
    if (range) range.max = escala.length - 1;
  }
  aplicarIndiceSliderQtde(escala.indexOf(valor));
}

function aplicarIndiceSliderQtde(indice) {
  if (!sliderQtdeState) return;
  const { escala } = sliderQtdeState;
  indice = Math.max(0, Math.min(escala.length - 1, indice));
  const valor = escala[indice];
  const mudou = valor !== sliderQtdeState.valor;
  sliderQtdeState.indice = indice;
  sliderQtdeState.valor = valor;

  const range = sliderQtdeState.pop.querySelector('.psq-range');
  if (range && parseInt(range.value, 10) !== indice) range.value = indice;
  const valEl = sliderQtdeState.pop.querySelector('.psq-valor');
  if (valEl) valEl.textContent = valor;
  if (sliderQtdeState.anchorEl) sliderQtdeState.anchorEl.textContent = valor;
  atualizarDestaqueSliderQtde();

  if (mudou) {
    if (navigator.vibrate) { try { navigator.vibrate(4); } catch (_) {} }
    clearTimeout(sliderQtdeState.timerCommit);
    // Na Compra Rápida o grid re-renderiza ao salvar: durante o arrasto só salva ao soltar
    const arrastandoCr = sliderQtdeState.contexto === 'cr' && gestoQtdeState && gestoQtdeState.arrastando;
    if (!arrastandoCr) sliderQtdeState.timerCommit = setTimeout(commitSliderQtdeMontar, 350);
  }
}

function atualizarDestaqueSliderQtde() {
  if (!sliderQtdeState) return;
  const { pop, escala, indice, valor } = sliderQtdeState;
  const range = pop.querySelector('.psq-range');
  if (range) {
    const pct = escala.length > 1 ? (indice / (escala.length - 1)) * 100 : 0;
    range.style.setProperty('--psq-pct', `${pct}%`);
  }
  pop.querySelectorAll('.psq-chip').forEach(c => c.classList.toggle('ativo', parseInt(c.dataset.valor, 10) === valor));
}

function commitSliderQtdeMontar() {
  if (!sliderQtdeState) return;
  clearTimeout(sliderQtdeState.timerCommit);
  const info = obterInfoSliderQtde(sliderQtdeState.contexto, sliderQtdeState.prodId);
  if (!info) return;
  if (info.qtde !== sliderQtdeState.valor) {
    if (sliderQtdeState.contexto === 'comprar') definirQuantidadeDireta(sliderQtdeState.prodId, sliderQtdeState.valor);
    else if (sliderQtdeState.contexto === 'cr') {
      alterarQtdeCompraRapida(sliderQtdeState.prodId, sliderQtdeState.valor - info.qtde);
      // O grid da Compra Rápida é re-renderizado: reancorar no novo botão
      const novo = Array.from(document.querySelectorAll('.qtde-num-slider-cr')).find(b => b.dataset.sliderId === String(sliderQtdeState.prodId));
      if (novo) { novo.classList.add('ativo'); sliderQtdeState.anchorEl = novo; }
    }
    else definirQuantidadeMontarLista(sliderQtdeState.prodId, sliderQtdeState.valor);
  }
}

function fecharSliderQtdeMontar() {
  if (!sliderQtdeState) return;
  commitSliderQtdeMontar();
  const { pop, anchorEl } = sliderQtdeState;
  if (anchorEl) anchorEl.classList.remove('ativo');
  if (pop && pop.parentNode) pop.parentNode.removeChild(pop);
  sliderQtdeState = null;
  document.removeEventListener('pointerdown', fecharSliderQtdeAoTocarFora, true);
  window.removeEventListener('resize', fecharSliderQtdeMontar);
  window.removeEventListener('scroll', fecharSliderQtdeMontar, true);
  document.removeEventListener('keydown', teclaSliderQtdeMontar);
}

function fecharSliderQtdeAoTocarFora(e) {
  if (!sliderQtdeState) return;
  if (sliderQtdeState.pop.contains(e.target)) return;
  if (e.target === sliderQtdeState.anchorEl) return; // o próprio número trata o gesto
  fecharSliderQtdeMontar();
  // Evita que o toque de fechar também marque/desmarque um card
  const engolirClick = (ev) => { ev.stopPropagation(); ev.preventDefault(); };
  document.addEventListener('click', engolirClick, true);
  setTimeout(() => document.removeEventListener('click', engolirClick, true), 400);
}

function teclaSliderQtdeMontar(e) {
  if (!sliderQtdeState) return;
  if (e.key === 'Escape' || e.key === 'Enter') { e.preventDefault(); fecharSliderQtdeMontar(); }
  else if (e.key === 'ArrowRight' || e.key === 'ArrowUp') { e.preventDefault(); aplicarIndiceSliderQtde(sliderQtdeState.indice + 1); }
  else if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') { e.preventDefault(); aplicarIndiceSliderQtde(sliderQtdeState.indice - 1); }
}

// Controle do Modal de Exclusão da Despensa (Centro da Página)
let itemParaExcluirId = null;

function excluirItemDespensa(produtoId, event) {
  if (event) event.stopPropagation();

  const prod = AppState.catalogo.find(p => String(p.id) === String(produtoId));
  if (!prod) return;

  itemParaExcluirId = produtoId;

  const modal = document.getElementById('modal-confirm-exclusao');
  const nomeEl = document.getElementById('modal-confirm-nome-item');
  if (nomeEl) {
    nomeEl.textContent = `"${prod.nome}"`;
  }

  if (modal) {
    modal.style.display = 'flex';
  }
}

function executarExclusaoConfirmada() {
  if (!itemParaExcluirId) return;

  const prod = AppState.catalogo.find(p => String(p.id) === String(itemParaExcluirId));
  if (prod) {
    if (prod.selecionado) {
      registrarEventoSincronizacao('desistiu', [prod.nome]);
    }
    if (!AppState.itensExcluidos) AppState.itensExcluidos = [];
    AppState.itensExcluidos.push(prod.nome.toLowerCase().trim());
    AppState.catalogo = AppState.catalogo.filter(p => String(p.id) !== String(itemParaExcluirId));
    sincronizarListaAtivaComCatalogo();
    salvarEstado(true);
    renderizarDespensa();
    renderizarListaCompras();
    atualizarCardResumo();
  }

  fecharModal('modal-confirm-exclusao');
  itemParaExcluirId = null;
}

// Modal Bonitinho para Adicionar Novo Item à Despensa
function abrirModalNovoItemDespensa() {
  const modal = document.getElementById('modal-novo-item-despensa');
  const input = document.getElementById('input-novo-item-nome');
  if (input) input.value = '';
  if (modal) {
    modal.style.display = 'flex';
    setTimeout(() => {
      if (input) input.focus();
    }, 100);
  }
}

function salvarNovoItemDespensaModal() {
  const input = document.getElementById('input-novo-item-nome');
  if (!input) return;
  const nome = input.value.trim();
  if (!nome) {
    input.focus();
    return;
  }

  const nomeLimpo = capitalizar(nome);
  const chaveIcone = detectarChaveIcone(nomeLimpo);
  const categoria = deduzirCategoria(nomeLimpo);
  const ref = AppState.mercadoReferencia && AppState.mercadoReferencia !== 'todos' ? AppState.mercadoReferencia : 'nenhum';
  const precoEstimado = obterPrecoEstimadoMercado({ nome: nomeLimpo, icone: chaveIcone, preco: 0 }, ref);

  const novoItem = {
    id: 'c_custom_' + Date.now(),
    nome: nomeLimpo,
    categoria: categoria,
    icone: chaveIcone,
    precoMedioDF: precoEstimado,
    ultimoPreco: precoEstimado,
    dataUltimoPreco: new Date().toISOString().slice(0, 10)
  };

  AppState.catalogo.push(novoItem);
  salvarEstado(true);
  fecharModal('modal-novo-item-despensa');
  renderizarDespensa();
}

// Modal Bonitinho para Editar Nome do Item na Despensa
let itemParaEditarNomeId = null;

function abrirModalEditarNomeDespensa(produtoId, event) {
  if (event) {
    if (event.stopPropagation) event.stopPropagation();
    if (event.preventDefault) event.preventDefault();
  }

  let prod = AppState.catalogo.find(p => String(p.id) === String(produtoId));
  if (!prod) {
    prod = AppState.listaAtiva.find(p => String(p.id) === String(produtoId));
  }
  if (!prod) return;

  itemParaEditarNomeId = produtoId;

  const modal = document.getElementById('modal-editar-nome-despensa');
  const inputNome = document.getElementById('input-editar-nome-produto');
  const inputCat = document.getElementById('input-editar-categoria-produto');

  if (inputNome) {
    inputNome.value = prod.nome;
  }
  if (inputCat) {
    inputCat.value = prod.categoria || 'Básicos e Grãos';
    if (!inputCat.value && prod.categoria) {
      for (let opt of inputCat.options) {
        if (opt.value.toLowerCase().trim() === prod.categoria.toLowerCase().trim()) {
          inputCat.value = opt.value;
          break;
        }
      }
    }
  }

  if (modal) {
    modal.style.display = 'flex';
    setTimeout(() => {
      if (inputNome) {
        inputNome.focus();
        inputNome.select();
      }
    }, 100);
  }
}

function salvarEdicaoNomeDespensaModal() {
  if (!itemParaEditarNomeId) return;

  const inputNome = document.getElementById('input-editar-nome-produto');
  const inputCat = document.getElementById('input-editar-categoria-produto');
  if (!inputNome) return;
  const novoNome = inputNome.value.trim();
  if (!novoNome) {
    inputNome.focus();
    return;
  }

  const novaCategoria = (inputCat && inputCat.value) 
    ? inputCat.value 
    : (deduzirCategoria(novoNome) || 'Diversos');

  const prod = AppState.catalogo.find(p => String(p.id) === String(itemParaEditarNomeId));
  const ref = AppState.mercadoReferencia && AppState.mercadoReferencia !== 'todos' ? AppState.mercadoReferencia : 'nenhum';

  if (prod) {
    const nomeAntigo = prod.nome;
    prod.nome = capitalizar(novoNome);
    prod.icone = detectarChaveIcone(prod.nome);
    prod.categoria = novaCategoria;
    const marcaDetectada = detectarMarca(prod.nome);
    if (marcaDetectada) prod.marca = marcaDetectada;

    // Se o produto estava com preço zerado ou nulo, recalcula imediatamente com base no novo nome
    if (!prod.preco || Number(prod.preco) === 0 || !prod.precoMedioDF || Number(prod.precoMedioDF) === 0) {
      const pEst = obterPrecoEstimadoMercado({ nome: prod.nome, icone: prod.icone, marca: prod.marca, categoria: prod.categoria, preco: 0 }, ref);
      if (pEst > 0) {
        prod.preco = pEst;
        prod.precoMedioDF = pEst;
        prod.ultimoPreco = pEst;
      }
    }

    // Atualiza também se esse item estiver presente na lista ativa de compras
    AppState.listaAtiva.forEach(it => {
      if (it.nome.toLowerCase().trim() === nomeAntigo.toLowerCase().trim() || it.id === `item_despensa_${prod.id}`) {
        it.nome = prod.nome;
        it.icone = prod.icone;
        it.categoria = prod.categoria;
        if (prod.marca) it.marca = prod.marca;
        if (!it.preco || Number(it.preco) === 0) {
          it.preco = prod.preco || obterPrecoEstimadoMercado({ nome: it.nome, icone: it.icone, marca: it.marca, categoria: it.categoria, preco: 0 }, ref);
        }
      }
    });

    salvarEstado(true);
    renderizarDespensa();
    renderizarListaCompras();
    atualizarCardResumo();
  } else {
    // Se for um item avulso adicionado na lista de compras
    const itemLista = AppState.listaAtiva.find(p => String(p.id) === String(itemParaEditarNomeId));
    if (itemLista) {
      itemLista.nome = capitalizar(novoNome);
      itemLista.icone = detectarChaveIcone(itemLista.nome);
      itemLista.categoria = novaCategoria;
      const marcaDetectada = detectarMarca(itemLista.nome);
      if (marcaDetectada) itemLista.marca = marcaDetectada;

      if (!itemLista.preco || Number(itemLista.preco) === 0) {
        const pEst = obterPrecoEstimadoMercado({ nome: itemLista.nome, icone: itemLista.icone, marca: itemLista.marca, categoria: itemLista.categoria, preco: 0 }, ref);
        if (pEst > 0) {
          itemLista.preco = pEst;
        }
      }

      salvarEstado(true);
      renderizarListaCompras();
      atualizarCardResumo();
    }
  }

  fecharModal('modal-editar-nome-despensa');
  itemParaEditarNomeId = null;
}

// Estado e Controles do Histórico de Compras
let modoExibicaoHistorico = (typeof localStorage !== 'undefined' && localStorage.getItem('app_modo_historico')) || 'compras'; // 'compras', 'itens' ou 'mais_comprados'
let termoBuscaHistorico = '';
let itensRascunhoHistorico = [];
let comprasExpandidasIds = new Set();

function alternarModoHistorico(modo) {
  modoExibicaoHistorico = modo;
  try {
    localStorage.setItem('app_modo_historico', modo);
  } catch (e) {}
  
  // Se não estiver na aba de histórico, navega para ela
  if (AppState.abaAtiva !== 'historico') {
    navegarParaAba('historico');
  }

  // Abas na visualização mobile
  const btnCompras = document.getElementById('tab-hist-compras');
  const btnItens = document.getElementById('tab-hist-itens');
  const btnMaisComprados = document.getElementById('tab-hist-mais-comprados');
  if (btnCompras) btnCompras.classList.toggle('ativa', modo === 'compras');
  if (btnItens) btnItens.classList.toggle('ativa', modo === 'itens');
  if (btnMaisComprados) btnMaisComprados.classList.toggle('ativa', modo === 'mais_comprados');

  // Sub-botões filhos na barra lateral PC
  const btnSideHistCompras = document.getElementById('btn-sidebar-hist-compras');
  const btnSideHistItens = document.getElementById('btn-sidebar-hist-itens');
  const btnSideHistMaisComprados = document.getElementById('btn-sidebar-hist-mais-comprados');
  if (btnSideHistCompras) btnSideHistCompras.classList.toggle('ativo', modo === 'compras');
  if (btnSideHistItens) btnSideHistItens.classList.toggle('ativo', modo === 'itens');
  if (btnSideHistMaisComprados) btnSideHistMaisComprados.classList.toggle('ativo', modo === 'mais_comprados');

  renderizarHistorico();
  atualizarAlturaPainelCongeladoCSS();
}

function filtrarHistorico(termo) {
  termoBuscaHistorico = (termo || '').toLowerCase().trim().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  renderizarHistorico();
}

function alternarCardCompraHistorico(compraId) {
  if (comprasExpandidasIds.has(compraId)) {
    comprasExpandidasIds.delete(compraId);
  } else {
    comprasExpandidasIds.add(compraId);
  }
  const elCard = document.getElementById(`card-hist-${compraId}`);
  if (elCard) {
    elCard.classList.toggle('aberto', comprasExpandidasIds.has(compraId));
  }
}

// Função utilitária para formatar intervalos de tempo entre compras (minutos, horas ou dias)
function formatarIntervaloMs(diffMs) {
  if (diffMs == null || isNaN(diffMs) || diffMs < 0) return '—';
  const totalMin = Math.floor(diffMs / (1000 * 60));
  const totalHoras = Math.floor(diffMs / (1000 * 60 * 60));
  const totalDias = Math.floor(diffMs / (1000 * 60 * 60 * 24));

  if (totalDias >= 1) {
    return `${totalDias}d`;
  } else if (totalHoras >= 1) {
    return `${totalHoras}h`;
  } else if (totalMin >= 1) {
    return `${totalMin}min`;
  } else {
    return `< 1min`;
  }
}

// Reduz o nome do produto para o histórico mantendo legibilidade e evitando quebra de alinhamento
function reduzirNomeHistorico(nome, maxChars = 28) {
  if (!nome) return '';
  const s = String(nome).trim();
  if (s.length <= maxChars) return s;
  let sub = s.slice(0, maxChars);
  const ultimoEspaco = sub.lastIndexOf(' ');
  if (ultimoEspaco >= 18) {
    sub = sub.slice(0, ultimoEspaco);
  }
  sub = sub.replace(/[\s\(\/\-,;.]+$/, '');
  return sub + '...';
}

// Renderizar Histórico Completo de Compras, Duração em Dias/Horas e Comparação %
function renderizarHistorico() {
  if (typeof deduplicarHistoricoCompraRapida === 'function') {
    deduplicarHistoricoCompraRapida();
  }
  const container = document.getElementById('historico-container');
  const containerResumo = document.getElementById('historico-cards-resumo');
  if (!container) return;

  if (!AppState.historico || AppState.historico.length === 0) {
    if (containerResumo) containerResumo.innerHTML = '';
    container.innerHTML = `
      <div style="text-align: center; padding: 40px 20px; background: white; border-radius: 16px; border: 1px dashed var(--border);">
        <div style="font-size: 2.2rem; margin-bottom: 10px;">🧾</div>
        <h3 style="font-weight: 800; color: var(--text-main);">Nenhuma compra no histórico ainda</h3>
        <p style="color: var(--text-muted); font-size: 0.88rem; margin-top: 6px; max-width: 480px; margin-left: auto; margin-right: auto;">
          Ao finalizar suas compras na aba <strong>Comprar</strong> ou clicando em <strong>+ Registrar Compra</strong> acima, o app calculará o intervalo entre as compras e a variação % de preços entre cada ida ao mercado!
        </p>
      </div>
    `;
    return;
  }

  // Ordenações cronológicas
  const historicoCrescente = [...AppState.historico].sort((a, b) => new Date(a.data) - new Date(b.data));
  const historicoDecrescente = [...AppState.historico].sort((a, b) => new Date(b.data) - new Date(a.data));

  // Por padrão, a compra mais recente fica aberta
  if (comprasExpandidasIds.size === 0 && historicoDecrescente.length > 0) {
    comprasExpandidasIds.add(historicoDecrescente[0].id);
  }

  // 1. Renderizar Métricas de Resumo no Topo
  if (containerResumo) {
    const totalGastoGeral = AppState.historico.reduce((acc, c) => acc + (Number(c.total) || 0), 0);
    const totalComprasQtd = AppState.historico.length;
    const ticketMedio = totalComprasQtd > 0 ? (totalGastoGeral / totalComprasQtd) : 0;

    let mediaIntervaloTxt = '—';
    if (historicoCrescente.length > 1) {
      let somaMs = 0;
      for (let i = 1; i < historicoCrescente.length; i++) {
        const d1 = new Date(historicoCrescente[i - 1].data);
        const d2 = new Date(historicoCrescente[i].data);
        somaMs += Math.max(0, d2.getTime() - d1.getTime());
      }
      const mediaMs = Math.round(somaMs / (historicoCrescente.length - 1));
      mediaIntervaloTxt = formatarIntervaloMs(mediaMs);
    }

    containerResumo.innerHTML = `
      <div class="card-resumo-hist" title="Total Gasto: ${formatarMoeda(totalGastoGeral)}">
        <div class="card-resumo-hist-ico" style="background: #ECFDF5; color: #059669;">💰</div>
        <div class="card-resumo-hist-info">
          <span class="card-resumo-hist-rotulo">Total</span>
          <span class="card-resumo-hist-valor" style="color: #059669;">${totalGastoGeral > 0 ? formatarMoeda(totalGastoGeral) : formatarMoeda(0)}</span>
        </div>
      </div>
      <div class="card-resumo-hist" title="Idas ao Mercado: ${totalComprasQtd} compras">
        <div class="card-resumo-hist-ico" style="background: #EEF2FF; color: #4F46E5;">🛒</div>
        <div class="card-resumo-hist-info">
          <span class="card-resumo-hist-rotulo">Idas</span>
          <span class="card-resumo-hist-valor">${totalComprasQtd} ${totalComprasQtd === 1 ? 'compra' : 'compras'}</span>
        </div>
      </div>
      <div class="card-resumo-hist" title="Ticket Médio: ${formatarMoeda(ticketMedio)}">
        <div class="card-resumo-hist-ico" style="background: #FFFBEB; color: #D97706;">📊</div>
        <div class="card-resumo-hist-info">
          <span class="card-resumo-hist-rotulo">Ticket</span>
          <span class="card-resumo-hist-valor">${ticketMedio > 0 ? formatarMoeda(ticketMedio) : formatarMoeda(0)}</span>
        </div>
      </div>
      <div class="card-resumo-hist" title="Intervalo Médio: ${mediaIntervaloTxt}">
        <div class="card-resumo-hist-ico" style="background: #F0FDF4; color: #16A34A;">⏱️</div>
        <div class="card-resumo-hist-info">
          <span class="card-resumo-hist-rotulo">Intervalo</span>
          <span class="card-resumo-hist-valor">${mediaIntervaloTxt}</span>
        </div>
      </div>
    `;
  }

  // 2. MODO 1: VISÃO POR COMPRAS (Lista cronológica detalhada com comparação vs anterior)
  if (modoExibicaoHistorico === 'compras') {
    let listaFiltrada = historicoDecrescente;
    if (termoBuscaHistorico) {
      listaFiltrada = listaFiltrada.filter(compra => {
        const merc = (compra.mercado || '').toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
        const temItem = (compra.itens || []).some(it => {
          const n = (it.nome || '').toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
          return n.includes(termoBuscaHistorico);
        });
        return merc.includes(termoBuscaHistorico) || temItem;
      });
    }

    if (listaFiltrada.length === 0) {
      container.innerHTML = `
        <div style="text-align: center; padding: 30px; background: white; border-radius: 12px; border: 1px dashed var(--border);">
          <p style="color: var(--text-muted); font-size: 0.9rem;">Nenhuma compra encontrada para o termo pesquisado.</p>
        </div>
      `;
      return;
    }

    let htmlCards = '';

    listaFiltrada.forEach(compra => {
      const isAberta = comprasExpandidasIds.has(compra.id);
      const dataObj = new Date(compra.data);
      const diaStr = dataObj.toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit', year: 'numeric' });
      const horaStr = dataObj.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });

      // Comparação da Compra inteira vs Compra Anterior
      const idxCrescente = historicoCrescente.findIndex(c => String(c.id) === String(compra.id));
      let badgeComparativoCompra = '';

      if (idxCrescente > 0) {
        const compraAnterior = historicoCrescente[idxCrescente - 1];
        const diffTotal = compra.total - compraAnterior.total;
        const pctTotal = compraAnterior.total > 0 ? ((diffTotal / compraAnterior.total) * 100) : 0;
        const diffMs = Math.max(0, new Date(compra.data).getTime() - new Date(compraAnterior.data).getTime());
        const intervaloCompraTxt = formatarIntervaloMs(diffMs);

        if (pctTotal > 0.05) {
          badgeComparativoCompra = `
            <span class="tag-comparativo-aumento" title="Aumento de ${formatarMoeda(diffTotal)} em relação à compra anterior (${intervaloCompraTxt} antes)">
              🔺 +${pctTotal.toFixed(1).replace('.', ',')}% vs anterior
            </span>
          `;
        } else if (pctTotal < -0.05) {
          badgeComparativoCompra = `
            <span class="tag-comparativo-reducao" title="Economia de ${formatarMoeda(Math.abs(diffTotal))} em relação à compra anterior (${intervaloCompraTxt} antes)">
              🔻 ${pctTotal.toFixed(1).replace('.', ',')}% vs anterior
            </span>
          `;
        } else {
          badgeComparativoCompra = `
            <span class="tag-comparativo-estavel" title="Valor idêntico à compra anterior (${intervaloCompraTxt} antes)">
              = Estável vs anterior
            </span>
          `;
        }
      } else {
        badgeComparativoCompra = `
          <span class="tag-comparativo-base" title="Compra Rápida registrada no histórico">
            ⚡ Compra Rápida
          </span>
        `;
      }

      // Linhas da Tabela de Itens Detalhados da Compra
      let linhasItensHtml = '';
      const itensCompra = compra.itens || [];

      itensCompra.forEach(it => {
        const nomeNorm = (it.nome || '').toLowerCase().trim();
        const qtde = it.qtde || 1;
        const precoUnit = Number(it.preco) || 0;
        const subtotal = Number(it.subtotal) || (qtde * precoUnit);

        // 1. Duração / Intervalo entre a compra atual e a anterior deste item
        const comprasDesteItem = historicoCrescente.filter(c => 
          (c.itens || []).some(itemCompra => (itemCompra.nome || '').toLowerCase().trim() === nomeNorm)
        );

        const itemIdxNaLinha = comprasDesteItem.findIndex(c => String(c.id) === String(compra.id));
        let tagDuracaoHtml = '';

        if (itemIdxNaLinha > 0) {
          const dataAnteriorItem = new Date(comprasDesteItem[itemIdxNaLinha - 1].data);
          const diffMs = Math.max(0, dataObj.getTime() - dataAnteriorItem.getTime());
          const intervaloTxt = formatarIntervaloMs(diffMs);
          tagDuracaoHtml = `<span class="tag-duracao-item" title="Intervalo de ${intervaloTxt} desde a compra anterior deste item">⏱️ ${intervaloTxt}</span>`;
        } else {
          tagDuracaoHtml = `<span class="tag-duracao-item" style="background: #F1F5F9; color: #64748B; border-color: #E2E8F0;" title="Primeira vez que este produto foi comprado">⏱️ 1ª compra</span>`;
        }

        // 2. Comparação de Preço do Item vs Compra Anterior do Mesmo Item
        let badgeComparativoItem = '';
        if (itemIdxNaLinha > 0) {
          const compraAntItem = comprasDesteItem[itemIdxNaLinha - 1];
          const itAnt = (compraAntItem.itens || []).find(itemCompra => (itemCompra.nome || '').toLowerCase().trim() === nomeNorm);
          const precoAnt = (itAnt && Number(itAnt.preco)) || 0;

          if (precoAnt > 0 && precoUnit > 0) {
            const diffPreco = precoUnit - precoAnt;
            const pctItem = ((diffPreco / precoAnt) * 100);

            if (pctItem > 0.05) {
              badgeComparativoItem = `<span class="tag-comparativo-aumento" title="Preço subiu de ${formatarMoeda(precoAnt)} para ${formatarMoeda(precoUnit)} (+${formatarMoeda(diffPreco)})">🔺 +${pctItem.toFixed(1).replace('.', ',')}%</span>`;
            } else if (pctItem < -0.05) {
              badgeComparativoItem = `<span class="tag-comparativo-reducao" title="Preço caiu de ${formatarMoeda(precoAnt)} para ${formatarMoeda(precoUnit)} (-${formatarMoeda(Math.abs(diffPreco))})">🔻 ${pctItem.toFixed(1).replace('.', ',')}%</span>`;
            } else {
              badgeComparativoItem = `<span class="tag-comparativo-estavel" title="Preço manteve-se em ${formatarMoeda(precoUnit)}">= Estável</span>`;
            }
          } else if (precoUnit > 0 && precoAnt <= 0) {
            badgeComparativoItem = `<span class="tag-comparativo-base">⭐ 1º preço</span>`;
          } else {
            badgeComparativoItem = `<span class="tag-comparativo-base" style="color: #94A3B8;">—</span>`;
          }
        } else {
          badgeComparativoItem = `<span class="tag-comparativo-base">⭐ 1ª compra</span>`;
        }

        linhasItensHtml += `
          <tr>
            <td class="td-hist-item">
              <div class="hist-prod-info">
                <span class="hist-prod-nome" title="${it.nome}">${reduzirNomeHistorico(it.nome, 28)}</span>
              </div>
            </td>
            <td class="td-hist-qtd"><span class="hist-qtd-num">${String(qtde).padStart(2, '0')}</span></td>
            <td class="td-hist-precoun">${precoUnit > 0 ? formatarMoeda(precoUnit) : '—'}</td>
            <td class="td-hist-total">${subtotal > 0 ? formatarMoeda(subtotal) : '—'}</td>
            <td class="td-hist-comp">${badgeComparativoItem}</td>
            <td class="td-hist-intervalo">${tagDuracaoHtml}</td>
          </tr>
        `;
      });

      // Supermercado registrado na compra (com logo se for mercado cadastrado)
      let nomeMercado = (compra.mercado || '').trim();
      if (/compra\s*r[aá]pida/i.test(nomeMercado)) {
        nomeMercado = '⚡ Compra Rápida';
      }
      let mercadoBadgeHtml = '';
      if (nomeMercado) {
        let logoSrc = null;
        if (typeof obterLogoMercado === 'function') {
          logoSrc = obterLogoMercado(nomeMercado);
        }
        if (logoSrc && (logoSrc.startsWith('data:') || logoSrc.endsWith('.png') || logoSrc.endsWith('.svg'))) {
          mercadoBadgeHtml = `
            <span class="hist-mercado-badge" title="Supermercado: ${escapeHtml(nomeMercado)}">
              <img src="${logoSrc}" alt="${escapeHtml(nomeMercado)}" class="hist-mercado-logo" onerror="this.style.display='none'" />
              <span class="hist-mercado-nome">${escapeHtml(nomeMercado)}</span>
            </span>
          `;
        } else {
          mercadoBadgeHtml = `
            <span class="hist-mercado-badge sem-logo" title="Supermercado: ${escapeHtml(nomeMercado)}">
              <span class="hist-mercado-nome">${escapeHtml(nomeMercado)}</span>
            </span>
          `;
        }
      }

      htmlCards += `
        <div class="historico-compra-card ${isAberta ? 'aberto' : ''}" id="card-hist-${compra.id}">
          <div class="historico-compra-cabecalho" onclick="alternarCardCompraHistorico('${compra.id}')">
            <div class="historico-compra-info-esq">
              <div class="historico-compra-data-hora">
                <span class="hist-data-negrito">${diaStr}</span>
                <span class="hist-hora-laranja">${horaStr}</span>
                ${mercadoBadgeHtml}
              </div>
            </div>
            <div class="historico-compra-info-dir">
              ${badgeComparativoCompra}
              <span class="historico-compra-itens-count">${itensCompra.length} ${itensCompra.length === 1 ? 'item' : 'itens'}</span>
              <span class="historico-total-compra-valor">${compra.total > 0 ? formatarMoeda(compra.total) : formatarMoeda(0)}</span>
              <button type="button" class="btn-acao-mini" onclick="event.stopPropagation(); excluirCompraHistorico('${compra.id}')" title="Excluir esta compra do histórico" style="color: #DC2626; border-color: #FCA5A5; background: #FEF2F2;">🗑️</button>
              <span class="historico-seta-toggle">▼</span>
            </div>
          </div>
          <div class="historico-detalhes-compra">
            <table class="tabela-historico-itens">
              <colgroup>
                <col class="col-hist-item">
                <col class="col-hist-qtd">
                <col class="col-hist-precoun">
                <col class="col-hist-total">
                <col class="col-hist-comp">
                <col class="col-hist-intervalo">
              </colgroup>
              <thead>
                <tr>
                  <th class="th-hist-item">Item</th>
                  <th class="th-hist-qtd">Qtd</th>
                  <th class="th-hist-precoun">Preço Un.</th>
                  <th class="th-hist-total">Total</th>
                  <th class="th-hist-comp">Comparação</th>
                  <th class="th-hist-intervalo">Intervalo</th>
                </tr>
              </thead>
              <tbody>
                ${linhasItensHtml}
              </tbody>
            </table>
          </div>
        </div>
      `;
    });

    container.innerHTML = `<div class="historico-lista-compras">${htmlCards}</div>`;
  } 
  // 3. MODO 2: VISÃO POR ITEM & CONSUMO (Agrupamento por produto, evolução de preços e intervalo médio)
  else {
    const mapaItens = new Map();

    historicoCrescente.forEach(compra => {
      const dataObj = new Date(compra.data);
      (compra.itens || []).forEach(it => {
        const nomeNorm = (it.nome || '').trim();
        const chave = nomeNorm.toLowerCase();
        if (!mapaItens.has(chave)) {
          mapaItens.set(chave, {
            nome: nomeNorm,
            compras: []
          });
        }
        mapaItens.get(chave).compras.push({
          data: dataObj,
          dataStr: dataObj.toLocaleDateString('pt-BR'),
          mercado: compra.mercado || 'Mercado',
          qtde: it.qtde || 1,
          preco: Number(it.preco) || 0,
          subtotal: Number(it.subtotal) || ((it.qtde || 1) * (Number(it.preco) || 0))
        });
      });
    });

    let listaItensUnicos = Array.from(mapaItens.values());

    if (termoBuscaHistorico) {
      listaItensUnicos = listaItensUnicos.filter(item => {
        const n = item.nome.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
        return n.includes(termoBuscaHistorico);
      });
    }

    if (listaItensUnicos.length === 0) {
      container.innerHTML = `
        <div style="text-align: center; padding: 30px; background: white; border-radius: 12px; border: 1px dashed var(--border);">
          <p style="color: var(--text-muted); font-size: 0.9rem;">Nenhum produto encontrado no histórico para a busca realizada.</p>
        </div>
      `;
      return;
    }

    // Ordena produtos por quantidade de vezes comprados decrescente
    listaItensUnicos.sort((a, b) => b.compras.length - a.compras.length);

    let htmlGridItens = '';

    listaItensUnicos.forEach(prod => {
      const totalVezes = prod.compras.length;
      const totalUnidades = prod.compras.reduce((acc, c) => acc + c.qtde, 0);
      const totalGastoProd = prod.compras.reduce((acc, c) => acc + c.subtotal, 0);

      // Último preço (compra mais recente)
      const ultimoPreco = Number(prod.compras[prod.compras.length - 1].preco) || 0;

      // Preço anterior (compra imediatamente anterior à última com preço)
      let precoAnterior = 0;
      if (totalVezes > 1) {
        precoAnterior = Number(prod.compras[prod.compras.length - 2].preco) || 0;
        if (precoAnterior <= 0) {
          for (let k = prod.compras.length - 2; k >= 0; k--) {
            if (Number(prod.compras[k].preco) > 0) {
              precoAnterior = Number(prod.compras[k].preco);
              break;
            }
          }
        }
      }

      let badgeVariacaoGeral = '';
      if (precoAnterior > 0 && ultimoPreco > 0) {
        const diffPreco = ultimoPreco - precoAnterior;
        const pctPreco = ((diffPreco / precoAnterior) * 100);
        if (pctPreco > 0.05) {
          badgeVariacaoGeral = `<span class="tag-comparativo-aumento">🔺 +${pctPreco.toFixed(1).replace('.', ',')}% vs anterior</span>`;
        } else if (pctPreco < -0.05) {
          badgeVariacaoGeral = `<span class="tag-comparativo-reducao">🔻 ${pctPreco.toFixed(1).replace('.', ',')}% vs anterior</span>`;
        }
      }

      // Cálculo do intervalo entre compras
      // Histórico das compras do produto em ordem cronológica (mais antiga para mais recente)
      const comprasExibidas = prod.compras.slice(-5);
      let registrosHtml = comprasExibidas.map(c => {
        const idxGlobal = prod.compras.indexOf(c);
        let intervaloRowTxt = '—';
        if (idxGlobal > 0) {
          const compraAnt = prod.compras[idxGlobal - 1];
          const diffMs = Math.max(0, c.data.getTime() - compraAnt.data.getTime());
          intervaloRowTxt = formatarIntervaloMs(diffMs);
        }

        const partes = (c.dataStr || '').split('/');
        const dataCurta = partes.length === 3 ? `${partes[0]}/${partes[1]}/${partes[2].slice(-2)}` : c.dataStr;
        const qtdeFmt = `${String(c.qtde).padStart(2, '0')}`;
        const precoFmt = c.preco > 0 ? formatarMoeda(c.preco) : '—';

        const badgeIntervaloHtml = (intervaloRowTxt !== '—')
          ? `<span class="hist-reg-intervalo" title="Intervalo desde a compra anterior">${intervaloRowTxt}</span>`
          : `<span class="hist-reg-intervalo vazio" title="Primeira compra registrada">—</span>`;

        return `
          <div class="linha-hist-registro">
            <span class="hist-reg-data">${dataCurta}</span>
            <span class="hist-reg-qtd">${qtdeFmt}</span>
            <span class="hist-reg-preco">${precoFmt}</span>
            ${badgeIntervaloHtml}
          </div>
        `;
      }).join('');

      htmlGridItens += `
        <div class="card-item-analise">
          <div class="card-item-analise-topo">
            <div class="card-item-analise-nome" title="${prod.nome}">${reduzirNomeHistorico(prod.nome, 28)}</div>
            ${badgeVariacaoGeral}
          </div>
          <div class="card-item-analise-registros">
            ${registrosHtml}
          </div>
        </div>
      `;
    });

    container.innerHTML = `<div class="historico-itens-grid">${htmlGridItens}</div>`;
  }

  // 3. MODO 3: RANKING POR MAIS COMPRADOS (Frequência, Quantidade e Gasto Acumulado)
  if (modoExibicaoHistorico === 'mais_comprados') {
    const mapaItens = new Map();

    AppState.historico.forEach(compra => {
      const dataObj = new Date(compra.data);
      (compra.itens || []).forEach(it => {
        const nomeNorm = (it.nome || '').trim();
        const chave = nomeNorm.toLowerCase();
        if (!mapaItens.has(chave)) {
          mapaItens.set(chave, {
            nome: nomeNorm,
            totalQtd: 0,
            vezesComprado: 0,
            totalGasto: 0,
            ultimoPreco: 0,
            ultimaData: dataObj,
            compras: []
          });
        }
        const ref = mapaItens.get(chave);
        const qtd = Number(it.qtde) || 1;
        const preco = Number(it.preco) || 0;
        const subtotal = Number(it.subtotal) || (qtd * preco);
        ref.totalQtd += qtd;
        ref.vezesComprado += 1;
        ref.totalGasto += subtotal;
        if (preco > 0) ref.ultimoPreco = preco;
        if (dataObj > ref.ultimaData) ref.ultimaData = dataObj;
        ref.compras.push({ data: dataObj, qtd, preco, subtotal, mercado: compra.mercado });
      });
    });

    let listaMaisComprados = Array.from(mapaItens.values());

    if (termoBuscaHistorico) {
      listaMaisComprados = listaMaisComprados.filter(item => {
        const n = item.nome.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
        return n.includes(termoBuscaHistorico);
      });
    }

    if (listaMaisComprados.length === 0) {
      container.innerHTML = `
        <div style="text-align: center; padding: 30px; background: white; border-radius: 12px; border: 1px dashed var(--border);">
          <p style="color: var(--text-muted); font-size: 0.9rem;">Nenhum produto encontrado no ranking.</p>
        </div>
      `;
      return;
    }

    // Ordenação: 1º por quantidade total de unidades compradas, depois por frequência
    listaMaisComprados.sort((a, b) => (b.totalQtd - a.totalQtd) || (b.vezesComprado - a.vezesComprado) || (b.totalGasto - a.totalGasto));

    const maxQtd = listaMaisComprados[0].totalQtd || 1;

    let htmlRanking = '';

    listaMaisComprados.forEach((prod, index) => {
      const pos = index + 1;
      let posClass = '';
      let medalhaTxt = `#${pos}`;
      if (pos === 1) { posClass = 'ouro'; medalhaTxt = '🥇 1º'; }
      else if (pos === 2) { posClass = 'prata'; medalhaTxt = '🥈 2º'; }
      else if (pos === 3) { posClass = 'bronze'; medalhaTxt = '🥉 3º'; }

      const pctBarra = Math.min(100, Math.max(8, Math.round((prod.totalQtd / maxQtd) * 100)));

      htmlRanking += `
        <div class="card-ranking-item">
          <div class="card-ranking-topo">
            <span class="card-ranking-posicao ${posClass}">${medalhaTxt}</span>
            <div class="card-ranking-nome" title="${prod.nome}">${prod.nome}</div>
          </div>

          <div class="card-ranking-stats">
            <div class="card-ranking-stat-col">
              <span class="card-ranking-stat-label">Total Comprado</span>
              <span class="card-ranking-stat-val" style="color: var(--primary);">${prod.totalQtd} un <span style="font-weight: 500; font-size: 0.72rem; color: var(--text-muted);">(${prod.vezesComprado}x)</span></span>
            </div>
            <div class="card-ranking-stat-col" style="text-align: center;">
              <span class="card-ranking-stat-label">Último Preço</span>
              <span class="card-ranking-stat-val">${prod.ultimoPreco > 0 ? formatarMoeda(prod.ultimoPreco) : '—'}</span>
            </div>
            <div class="card-ranking-stat-col" style="text-align: right;">
              <span class="card-ranking-stat-label">Gasto Total</span>
              <span class="card-ranking-stat-val" style="color: #059669;">${prod.totalGasto > 0 ? formatarMoeda(prod.totalGasto) : formatarMoeda(0)}</span>
            </div>
          </div>

          <div class="card-ranking-barra-wrapper" title="${prod.totalQtd} unidades compradas (${pctBarra}% do líder)">
            <div class="card-ranking-barra-fill" style="width: ${pctBarra}%;"></div>
          </div>
        </div>
      `;
    });

    container.innerHTML = `<div class="historico-ranking-grid">${htmlRanking}</div>`;
  }

  if (typeof atualizarAlturaPainelCongeladoCSS === 'function') {
    atualizarAlturaPainelCongeladoCSS();
  }
}

// Modal e Registro Manual de Compras no Histórico
function abrirModalNovaCompraHistorico() {
  itensRascunhoHistorico = [];
  const elMercado = document.getElementById('hist-input-mercado');
  const elData = document.getElementById('hist-input-data');
  if (elMercado) elMercado.value = '';
  if (elData) {
    const agora = new Date();
    agora.setMinutes(agora.getMinutes() - agora.getTimezoneOffset());
    elData.value = agora.toISOString().slice(0, 16);
  }
  atualizarListaRascunhoHistorico();
  abrirModal('modal-nova-compra-historico');
}

function adicionarItemRascunhoHistorico() {
  const elNome = document.getElementById('hist-item-nome');
  const elQtde = document.getElementById('hist-item-qtde');
  const elPreco = document.getElementById('hist-item-preco');

  const nome = elNome ? elNome.value.trim() : '';
  const qtde = elQtde ? Math.max(1, Number(elQtde.value) || 1) : 1;
  const preco = elPreco ? Math.max(0, Number(elPreco.value.replace(',', '.')) || 0) : 0;

  if (!nome) {
    alert('Digite o nome do produto.');
    return;
  }

  itensRascunhoHistorico.push({
    nome: nome,
    qtde: qtde,
    preco: preco,
    subtotal: qtde * preco
  });

  if (elNome) elNome.value = '';
  if (elQtde) elQtde.value = '1';
  if (elPreco) elPreco.value = '';
  if (elNome) elNome.focus();

  atualizarListaRascunhoHistorico();
}

function removerItemRascunhoHistorico(index) {
  itensRascunhoHistorico.splice(index, 1);
  atualizarListaRascunhoHistorico();
}

function atualizarListaRascunhoHistorico() {
  const container = document.getElementById('lista-rascunho-itens-historico');
  const totalEl = document.getElementById('hist-total-rascunho');
  if (!container) return;

  if (itensRascunhoHistorico.length === 0) {
    container.innerHTML = `<span style="font-size: 0.78rem; color: var(--text-muted); padding: 6px;">Nenhum item adicionado à compra ainda.</span>`;
    if (totalEl) totalEl.textContent = formatarMoeda(0);
    return;
  }

  let total = 0;
  container.innerHTML = itensRascunhoHistorico.map((it, idx) => {
    total += it.subtotal;
    return `
      <div class="item-rascunho-linha">
        <span><strong>${it.qtde}x</strong> ${it.nome} (${formatarMoeda(it.preco)} un.)</span>
        <div>
          <strong style="color: #059669; margin-right: 8px;">${formatarMoeda(it.subtotal)}</strong>
          <button type="button" onclick="removerItemRascunhoHistorico(${idx})" style="background: none; border: none; color: #DC2626; cursor: pointer; font-size: 0.8rem;">✕</button>
        </div>
      </div>
    `;
  }).join('');

  if (totalEl) totalEl.textContent = formatarMoeda(total);
}

function salvarNovaCompraHistorico() {
  const elMercado = document.getElementById('hist-input-mercado');
  const elData = document.getElementById('hist-input-data');

  const mercado = (elMercado && elMercado.value.trim()) || 'Supermercado';
  const dataVal = (elData && elData.value) ? new Date(elData.value).toISOString() : new Date().toISOString();

  if (itensRascunhoHistorico.length === 0) {
    alert('Adicione pelo menos 1 item para salvar a compra.');
    return;
  }

  const total = itensRascunhoHistorico.reduce((acc, it) => acc + it.subtotal, 0);

  const novaCompra = {
    id: 'h_' + Date.now(),
    data: dataVal,
    mercado: mercado,
    total: total,
    itensQtd: itensRascunhoHistorico.length,
    itens: [...itensRascunhoHistorico]
  };

  AppState.historico.unshift(novaCompra);
  comprasExpandidasIds.add(novaCompra.id);

  salvarEstado(true);
  fecharModal('modal-nova-compra-historico');
  renderizarHistorico();
}

let compraParaExcluirId = null;

function excluirCompraHistorico(compraId) {
  compraParaExcluirId = compraId;
  const compra = AppState.historico.find(c => String(c.id) === String(compraId));
  
  const modal = document.getElementById('modal-confirm-excluir-compra');
  const dataEl = document.getElementById('modal-confirm-compra-data');
  const valorEl = document.getElementById('modal-confirm-compra-valor');
  
  if (compra) {
    const d = new Date(compra.data);
    const dataFmt = d.toLocaleDateString('pt-BR');
    const horaFmt = d.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });
    const totFmt = compra.total > 0 ? formatarMoeda(compra.total) : formatarMoeda(0);
    
    if (dataEl) dataEl.textContent = `${dataFmt}, ${horaFmt}`;
    if (valorEl) valorEl.textContent = totFmt;
  }
  
  if (modal) modal.style.display = 'flex';
}

function executarExclusaoCompraConfirmada() {
  if (!compraParaExcluirId) return;
  AppState.historico = AppState.historico.filter(c => String(c.id) !== String(compraParaExcluirId));
  salvarEstado(true);
  fecharModal('modal-confirm-excluir-compra');
  compraParaExcluirId = null;
  renderizarHistorico();
  mostrarNotificacaoToast("🗑️ Compra excluída do histórico com sucesso!");
}

// Ações nos Itens da Lista de Compras
// Lógica anti-toque acidental: 1 clique para marcar como comprado;
// 2 cliques (confirmação em até 3 segundos) para desmarcar.
let itemPendenteDesmarcarId = null;
let timerPendenteDesmarcar = null;
let houveArrastoRecente = false;

function atualizarVisualItemLinha(item, isPendente = false) {
  if (!item) return false;
  const tr = document.getElementById(`tr-item-${item.id}`);
  if (!tr) return false;

  tr.className = `mcol-tr-item ${item.compraRapida ? 'tr-item-compra-rapida' : ''} ${item.compraRapida && AppState.fundoCompraRapidaClaro !== false ? 'fundo-claro' : ''} ${item.comprado ? 'item-linha-comprado' : ''} ${isPendente ? 'pendente-desmarcar' : ''}`;

  const chk = tr.querySelector('.check-item-comprado');
  if (chk) {
    chk.checked = !!item.comprado;
    if (item.comprado) {
      chk.setAttribute('checked', 'checked');
    } else {
      chk.removeAttribute('checked');
    }
    chk.title = item.comprado ? 'Desmarcar produto' : 'Marcar como pego no carrinho';
  }

  const nomeEl = tr.querySelector('.mcol-prod-nome');
  if (nomeEl) {
    if (item.comprado && !isPendente) {
      nomeEl.classList.add('texto-riscado');
    } else {
      nomeEl.classList.remove('texto-riscado');
    }
  }

  const infoEsquerda = tr.querySelector('.mcol-prod-info-esquerda');
  if (infoEsquerda) {
    let badgePendenteEl = infoEsquerda.querySelector('.badge-confirmar-desmarcar');
    if (isPendente) {
      if (!badgePendenteEl) {
        badgePendenteEl = document.createElement('span');
        badgePendenteEl.className = 'badge-confirmar-desmarcar';
        badgePendenteEl.title = 'Clique mais uma vez para desmarcar';
        badgePendenteEl.textContent = '⚠️ Toque novamente para desmarcar';
        badgePendenteEl.onclick = (e) => {
          e.stopPropagation();
          alternarItemComprado(item.id);
        };
        infoEsquerda.appendChild(badgePendenteEl);
      }
    } else if (badgePendenteEl) {
      badgePendenteEl.remove();
    }

    // Remove eventuais tags antigas da esquerda
    const oldRapidaEsq = infoEsquerda.querySelector('.tag-compra-rapida-card');
    if (oldRapidaEsq) oldRapidaEsq.remove();
    const oldNovoEsq = infoEsquerda.querySelector('.tag-novo-pedido-casa');
    if (oldNovoEsq) oldNovoEsq.remove();
  }

  // Atualiza badge de quem retirou (na frente do item, sem ícone à esquerda) e ticket do autor
  const precoGrupo = tr.querySelector('.mcol-prod-preco-grupo');
  const zonaMarcar = tr.querySelector('.mcol-prod-zona-clique-marcar');
  if (precoGrupo) {
    const strayBadgePreco = precoGrupo.querySelector('.badge-comprado-por');
    if (strayBadgePreco) strayBadgePreco.remove();
  }
  if (zonaMarcar) {
    let badgeCompradoEl = zonaMarcar.querySelector('.badge-comprado-por');
    if (AppState.exibirCompradorCard !== false && item.comprado && item.compradoPor && !isPendente) {
      if (!badgeCompradoEl) {
        badgeCompradoEl = document.createElement('span');
        badgeCompradoEl.className = 'badge-comprado-por';
        const infoEsq = zonaMarcar.querySelector('.mcol-prod-info-esquerda');
        if (infoEsq && infoEsq.nextSibling) {
          zonaMarcar.insertBefore(badgeCompradoEl, infoEsq.nextSibling);
        } else {
          zonaMarcar.appendChild(badgeCompradoEl);
        }
      }
      badgeCompradoEl.title = `Retirado por ${item.compradoPor}`;
      badgeCompradoEl.innerHTML = `<span class="nome-comprador-txt">${escapeHtml(item.compradoPor)} já pegou</span>`;
    } else if (badgeCompradoEl) {
      badgeCompradoEl.remove();
    }
  }

  if (precoGrupo) {
    const favBtnEl = precoGrupo.querySelector('.btn-favorito-item') || precoGrupo.querySelector('.btn-mic-preco-verde');
    let tagRapidaEl = tr.querySelector('.tag-compra-rapida-card');
    let tagNovoEl = tr.querySelector('.tag-novo-pedido-casa');

    if (item.compraRapida && !item.comprado) {
      if (tagNovoEl) tagNovoEl.remove();
      if (!tagRapidaEl) {
        tagRapidaEl = document.createElement('span');
        tagRapidaEl.className = 'tag-compra-rapida-card';
        tagRapidaEl.title = `Compra Rápida pedida por ${item.adicionadoPor || 'Casa'}`;
        tagRapidaEl.onclick = (e) => {
          alternarItemComprado(item.id);
        };
        if (zonaMarcar) {
          zonaMarcar.appendChild(tagRapidaEl);
        } else {
          precoGrupo.insertBefore(tagRapidaEl, favBtnEl || null);
        }
      }
      tagRapidaEl.innerHTML = `<span class="tag-cr-autor-preto">${escapeHtml(item.adicionadoPor || 'Casa')}</span>`;
    } else {
      if (tagRapidaEl) tagRapidaEl.remove();
      if (item.novoPedidoCasa && !item.comprado) {
        if (!tagNovoEl) {
          tagNovoEl = document.createElement('span');
          tagNovoEl.className = 'tag-novo-pedido-casa';
          tagNovoEl.title = `Pedido de ${item.adicionadoPor || 'Casa'}`;
          tagNovoEl.onclick = (e) => {
            alternarItemComprado(item.id);
          };
          if (zonaMarcar) {
            zonaMarcar.appendChild(tagNovoEl);
          } else {
            precoGrupo.insertBefore(tagNovoEl, favBtnEl || null);
          }
        }
        tagNovoEl.innerHTML = `<span class="seta-laranja-pedido">▶</span><span class="nome-pedido-txt">${escapeHtml(item.adicionadoPor || 'Casa')}</span>`;
      } else if (tagNovoEl) {
        tagNovoEl.remove();
      }
    }
  }
  const strayBadge = tr.querySelector('.mcol-prod-card-cell > .badge-confirmar-desmarcar');
  if (strayBadge) strayBadge.remove();

  return true;
}

function truncarNome18Caracteres(texto) {
  const str = String(texto || '').trim();
  if (str.length > 18) {
    return str.slice(0, 18) + '...';
  }
  return str;
}

function obterUsuarioLogadoFiel() {
  try {
    // 1. Verifica sessão autenticada salva no localStorage
    const rawLogin = localStorage.getItem('app_login_autorizado_v1');
    if (rawLogin) {
      const parsed = JSON.parse(rawLogin);
      if (parsed && parsed.nome && String(parsed.nome).trim()) {
        const nomeLogon = String(parsed.nome).trim();
        AppState.usuarioAtivo = nomeLogon;
        return nomeLogon;
      }
      if (parsed && (parsed.id || parsed.credencial) && Array.isArray(AppState.usuarios)) {
        const u = AppState.usuarios.find(usr =>
          (parsed.id && String(usr.id) === String(parsed.id)) ||
          (parsed.credencial && String(usr.credencial || '').toLowerCase() === String(parsed.credencial).toLowerCase())
        );
        if (u && u.nome) {
          AppState.usuarioAtivo = u.nome;
          return u.nome;
        }
      }
    }

    // 2. Verifica usuário autenticado no Firebase Auth
    if (typeof firebase !== 'undefined' && firebase.auth && firebase.auth().currentUser) {
      const fbUser = firebase.auth().currentUser;
      if (fbUser.email && typeof buscarUsuarioPorCredencial === 'function') {
        const uFb = buscarUsuarioPorCredencial(fbUser.email);
        if (uFb && uFb.nome) {
          AppState.usuarioAtivo = uFb.nome;
          return uFb.nome;
        }
      }
      if (fbUser.displayName && String(fbUser.displayName).trim()) {
        const nomeFb = String(fbUser.displayName).trim();
        AppState.usuarioAtivo = nomeFb;
        return nomeFb;
      }
    }

    // 3. Verifica o nome exibido no cabeçalho do perfil logado
    const elHeader = document.getElementById('nome-perfil-header');
    if (elHeader && elHeader.textContent && elHeader.textContent.trim()) {
      const nomeHeader = elHeader.textContent.trim();
      AppState.usuarioAtivo = nomeHeader;
      return nomeHeader;
    }

    // 4. Fallback para usuario_nome_ativo / AppState.usuarioAtivo
    const salvoAtivo = localStorage.getItem('usuario_nome_ativo');
    if (salvoAtivo && salvoAtivo.trim()) {
      AppState.usuarioAtivo = salvoAtivo.trim();
      return salvoAtivo.trim();
    }
  } catch (e) {}
  return AppState.usuarioAtivo || 'Irandy';
}

function dispensarAlertaNovoPedido(id) {
  const item = AppState.listaAtiva.find(i => String(i.id) === String(id));
  if (item) {
    item.novoPedidoCasa = false;
    const cat = AppState.catalogo.find(c => String(c.id) === String(id) || String(c.id) === String(item.catalogoId));
    if (cat) cat.novoPedidoCasa = false;
    registrarTimestampModificacaoItem(item.id);
    salvarEstado(true);
    renderizarListaCompras();
  }
}

function dispensarTodosNovosPedidos() {
  (AppState.listaAtiva || []).forEach(i => {
    i.novoPedidoCasa = false;
  });
  (AppState.catalogo || []).forEach(c => {
    c.novoPedidoCasa = false;
  });
  salvarEstado(true);
  renderizarListaCompras();
}

// Reordena a linha dentro do bloco da sua categoria no DOM de forma 100% lisa, sem recriar a tabela
function reordenarLinhaNaCategoria(item) {
  if (!item) return false;
  const tr = document.getElementById(`tr-item-${item.id}`);
  if (!tr || !tr.parentElement) return false;

  const tbody = tr.parentElement;

  // Encontra o cabeçalho separador desta categoria (anterior a este tr)
  let curr = tr.previousElementSibling;
  let headerCat = null;
  while (curr) {
    if (curr.classList && curr.classList.contains('mcol-tr-categoria-separador')) {
      headerCat = curr;
      break;
    }
    curr = curr.previousElementSibling;
  }

  // Encontra o próximo cabeçalho separador de categoria (se houver)
  let nextCatHeader = null;
  curr = tr.nextElementSibling;
  while (curr) {
    if (curr.classList && curr.classList.contains('mcol-tr-categoria-separador')) {
      nextCatHeader = curr;
      break;
    }
    curr = curr.nextElementSibling;
  }

  // Coleta as outras linhas de itens desta categoria
  const itemRows = [];
  curr = headerCat ? headerCat.nextElementSibling : tbody.firstElementChild;
  while (curr && curr !== nextCatHeader) {
    if (curr.classList && curr.classList.contains('mcol-tr-item') && curr !== tr) {
      itemRows.push(curr);
    }
    curr = curr.nextElementSibling;
  }

  // Se for da Compra Rápida, o divisor da linha pontilhada é a fronteira final absoluta!
  const ehCR = !!(item.compraRapida || (headerCat && headerCat.id === 'secao-topo-compra-rapida'));
  const divisorCR = ehCR ? tbody.querySelector('.mcol-tr-divisor-compra-rapida') : null;
  const fronteiraFinal = divisorCR || nextCatHeader;

  if (item.comprado) {
    // Move para o final do bloco desta categoria (mas ANTES do divisor na Compra Rápida!)
    if (fronteiraFinal) {
      tbody.insertBefore(tr, fronteiraFinal);
    } else {
      tbody.appendChild(tr);
    }
  } else {
    // Desmarcado: move para antes do primeiro item comprado desta categoria
    const primeiroComprado = itemRows.find(r => r.classList.contains('item-linha-comprado'));
    if (primeiroComprado) {
      tbody.insertBefore(tr, primeiroComprado);
    } else if (fronteiraFinal) {
      tbody.insertBefore(tr, fronteiraFinal);
    } else {
      tbody.appendChild(tr);
    }
  }
  return true;
}

function alternarItemComprado(id) {
  if (houveArrastoRecente) return;
  if (typeof bloquearClickComprarAte !== 'undefined' && Date.now() < bloquearClickComprarAte) return;
  if (typeof popoverAcaoComprarState !== 'undefined' && popoverAcaoComprarState.el) {
    fecharPopoverAcaoComprar();
    return;
  }
  if (typeof modoSelecaoMultiplaComprar !== 'undefined' && modoSelecaoMultiplaComprar) {
    alternarSelecaoCardComprar(id);
    return;
  }
  const item = AppState.listaAtiva.find(i => String(i.id) === String(id));
  if (!item) return;

  const ehItemCR = !!(item.compraRapida || String(item.id).startsWith('cr_item_'));
  const idCatLimpo = String(item.catalogoId || String(item.id).replace(/^cr_item_/, ''));
  const nomeUsuarioLogado = obterUsuarioLogadoFiel();

  // CASO 1: Item ainda NÃO comprado -> Marca imediatamente com 1 clique!
  if (!item.comprado) {
    cancelarPendenteDesmarcar();
    item.comprado = true;
    item.compradoPor = nomeUsuarioLogado;
    item.compradoPorIcone = AppState.usuarioIcone || (nomeUsuarioLogado === 'Sioneide' ? '👩' : '👨');
    item.compradoEm = Date.now();
    item.novoPedidoCasa = false;
    if (!ehItemCR) {
      item._compradoExplicitoListaNormal = true;
    }

    const catItem = AppState.catalogo.find(c => String(c.id) === idCatLimpo || String(c.id) === String(item.id));
    if (catItem) {
      if (ehItemCR) {
        catItem.compradoCR = true;
        catItem.compradoPorCR = item.compradoPor;
        catItem.compradoPorIconeCR = item.compradoPorIcone;
        catItem.compradoEmCR = item.compradoEm;
        // Se este produto também está na Lista de Compras normal e ainda não foi comprado lá, garante que continue NÃO comprado!
        if (catItem.selecionado && !catItem._compradoExplicitoListaNormal) {
          catItem.comprado = false;
          catItem.compradoPor = null;
          catItem.compradoPorIcone = null;
          catItem.compradoEm = null;
          const itemNormalAtivo = (AppState.listaAtiva || []).find(
            i => !i.compraRapida && !String(i.id).startsWith('cr_item_') && String(i.catalogoId || i.id) === String(catItem.id)
          );
          if (itemNormalAtivo) {
            itemNormalAtivo.comprado = false;
            itemNormalAtivo.compradoPor = null;
            itemNormalAtivo.compradoPorIcone = null;
            itemNormalAtivo.compradoEm = null;
          }
        }
      } else {
        catItem.comprado = true;
        catItem._compradoExplicitoListaNormal = true;
        catItem.compradoPor = item.compradoPor;
        catItem.compradoPorIcone = item.compradoPorIcone;
        catItem.compradoEm = item.compradoEm;
        catItem.novoPedidoCasa = false;
      }
      registrarTimestampModificacaoItem(catItem.id);
      registrarTimestampModificacaoItem('cr_item_' + catItem.id);
    }

    registrarTimestampModificacaoItem(item.id);
    salvarEstado(true);
    if (typeof forcarSincronizacaoImediataNuvem === 'function') {
      forcarSincronizacaoImediataNuvem();
    }
    if (typeof atualizarBadgeCompraRapida === 'function') atualizarBadgeCompraRapida();

    const catAlvo = ehItemCR ? '⚡ COMPRA RÁPIDA / EMERGENCIAL' : (item.categoria || 'Diversos');
    const atualizouDOM = atualizarVisualItemLinha(item, false);
    if (atualizouDOM) {
      setTimeout(() => {
        reordenarLinhaNaCategoria(item);
      }, 120);
      atualizarCardResumo();
      atualizarBalaoTotalCategoria(catAlvo);
      atualizarCardEconomiaSidebar();
    } else {
      renderizarListaCompras();
      atualizarCardResumo();
    }

    // Quando marcar todos os itens de FAVOR COMPRAR!! (Compra Rápida), exibe modalzinho "Compra finalizada!" e some em seguida!
    if (ehItemCR) {
      const itensCR = (AppState.listaAtiva || []).filter(i => i.compraRapida || String(i.id).startsWith('cr_item_'));
      const todosCRComprados = itensCR.length > 0 && itensCR.every(i => i.comprado);
      if (todosCRComprados) {
        setTimeout(() => {
          if (typeof finalizarBlocoCompraRapidaAutomatico === 'function') {
            finalizarBlocoCompraRapidaAutomatico();
          }
        }, 220);
      }
      return;
    }

    // Finalização Automática quando marcar o último item da Lista de Compras normal
    const itensListaNormal = (AppState.listaAtiva || []).filter(i => !i.compraRapida && !String(i.id).startsWith('cr_item_'));
    const todosComprados = itensListaNormal.length > 0 && itensListaNormal.every(i => i.comprado);
    if (todosComprados) {
      setTimeout(() => {
        abrirModalFinalizarCompra(true);
      }, 350);
    }
    return;
  }

  // CASO 2: Item JÁ ESTÁ COMPRADO -> Exige 2 cliques para desmarcar (com aviso de confirmação)
  if (itemPendenteDesmarcarId === id) {
    // 2º clique confirmado dentro da janela de tempo: Desmarca o item!
    cancelarPendenteDesmarcar();
    item.comprado = false;
    item.compradoPor = null;
    item.compradoPorIcone = null;
    item.compradoEm = null;
    if (!ehItemCR) {
      item._compradoExplicitoListaNormal = false;
    }

    const catItem = AppState.catalogo.find(c => String(c.id) === idCatLimpo || String(c.id) === String(item.id));
    if (catItem) {
      if (ehItemCR) {
        catItem.compradoCR = false;
        catItem.compradoPorCR = null;
        catItem.compradoPorIconeCR = null;
        catItem.compradoEmCR = null;
      } else {
        catItem.comprado = false;
        catItem._compradoExplicitoListaNormal = false;
        catItem.compradoPor = null;
        catItem.compradoPorIcone = null;
        catItem.compradoEm = null;
      }
      registrarTimestampModificacaoItem(catItem.id);
      registrarTimestampModificacaoItem('cr_item_' + catItem.id);
    }

    registrarTimestampModificacaoItem(item.id);
    salvarEstado(true);
    if (typeof atualizarBadgeCompraRapida === 'function') atualizarBadgeCompraRapida();

    const catAlvo = item.compraRapida ? '⚡ COMPRA RÁPIDA / EMERGENCIAL' : (item.categoria || 'Diversos');
    const atualizouDOM = atualizarVisualItemLinha(item, false);
    if (atualizouDOM) {
      setTimeout(() => {
        reordenarLinhaNaCategoria(item);
      }, 120);
      atualizarCardResumo();
      atualizarBalaoTotalCategoria(catAlvo);
      atualizarCardEconomiaSidebar();
    } else {
      renderizarListaCompras();
      atualizarCardResumo();
    }
  } else {
    // 1º clique: entra no estado de aviso/confirmação
    cancelarPendenteDesmarcar();
    itemPendenteDesmarcarId = id;

    if (!atualizarVisualItemLinha(item, true)) {
      renderizarListaCompras();
    }

    // Janela de 4 segundos para expirar a confirmação se não houver o 2º clique
    timerPendenteDesmarcar = setTimeout(() => {
      cancelarPendenteDesmarcar();
    }, 4000);
  }
}

function cancelarPendenteDesmarcar() {
  if (timerPendenteDesmarcar) {
    clearTimeout(timerPendenteDesmarcar);
    timerPendenteDesmarcar = null;
  }
  if (itemPendenteDesmarcarId) {
    const pendenteItem = AppState.listaAtiva.find(i => String(i.id) === String(itemPendenteDesmarcarId));
    itemPendenteDesmarcarId = null;
    if (pendenteItem) {
      atualizarVisualItemLinha(pendenteItem, false);
    }
  }
}

function alterarQuantidade(id, delta) {
  const item = AppState.listaAtiva.find(i => String(i.id) === String(id));
  if (item) {
    let novaQtde = (item.qtde || 1) + delta;
    if (novaQtde < 1) novaQtde = 1;
    item.qtde = novaQtde;

    const prodCat = AppState.catalogo.find(p => String(p.id) === String(item.catalogoId || item.id));
    if (prodCat) {
      if (item.compraRapida) {
        prodCat.qtdeCR = novaQtde;
        if (typeof estadoCompraRapida !== 'undefined' && estadoCompraRapida.selecionadosTemp && estadoCompraRapida.selecionadosTemp.has(String(prodCat.id))) {
          estadoCompraRapida.selecionadosTemp.get(String(prodCat.id)).qtde = novaQtde;
        }
      } else {
        prodCat.qtde = novaQtde;
      }
      registrarTimestampModificacaoItem(prodCat.id);
    }

    salvarEstado(true);
    atualizarCardResumo();
    const catAlvo = item.compraRapida ? '⚡ COMPRA RÁPIDA / EMERGENCIAL' : (item.categoria || 'Diversos');
    atualizarBalaoTotalCategoria(catAlvo);

    const inputQtde = document.querySelector(`#tr-item-${id} .input-qtde-tabela, #tr-item-${id} .qtde-num-slider`);
    if (inputQtde) {
      if (inputQtde.tagName === 'INPUT') inputQtde.value = novaQtde; else inputQtde.textContent = novaQtde;
    } else if (AppState.abaAtiva === 'mercados') {
      renderizarComparadorDF();
    } else {
      renderizarListaCompras();
    }
  }
}

function definirQuantidadeDireta(id, novoValor) {
  const item = AppState.listaAtiva.find(i => String(i.id) === String(id));
  if (item) {
    let val = parseInt(novoValor, 10);
    if (isNaN(val) || val < 1) val = 1;
    item.qtde = val;

    const prodCat = AppState.catalogo.find(p => String(p.id) === String(item.catalogoId || item.id));
    if (prodCat) {
      if (item.compraRapida) {
        prodCat.qtdeCR = val;
        if (typeof estadoCompraRapida !== 'undefined' && estadoCompraRapida.selecionadosTemp && estadoCompraRapida.selecionadosTemp.has(String(prodCat.id))) {
          estadoCompraRapida.selecionadosTemp.get(String(prodCat.id)).qtde = val;
        }
      } else {
        prodCat.qtde = val;
      }
      registrarTimestampModificacaoItem(prodCat.id);
    }

    salvarEstado(true);
    atualizarCardResumo();
    const catAlvo = item.compraRapida ? '⚡ COMPRA RÁPIDA / EMERGENCIAL' : (item.categoria || 'Diversos');
    atualizarBalaoTotalCategoria(catAlvo);

    const inputQtde = document.querySelector(`#tr-item-${id} .input-qtde-tabela, #tr-item-${id} .qtde-num-slider`);
    if (inputQtde) {
      if (inputQtde.tagName === 'INPUT') inputQtde.value = val; else inputQtde.textContent = val;
    } else if (AppState.abaAtiva === 'mercados') {
      renderizarComparadorDF();
    } else {
      renderizarListaCompras();
    }
  }
}

function alterarPrecoItem(id, novoPrecoStr, redeRef) {
  const item = AppState.listaAtiva.find(i => i.id === id);
  if (item) {
    const precoFloat = parseFloat(novoPrecoStr.replace(',', '.'));
    const val = isNaN(precoFloat) ? 0 : precoFloat;
    item.preco = val;
    item.precoReferencia = val;
    if (redeRef && redeRef !== 'todos' && redeRef !== 'nenhum') {
      if (!item.precosMercados) item.precosMercados = {};
      item.precosMercados[redeRef] = val;
      item.origemPreco = redeRef;
    }
    const catItem = AppState.catalogo.find(c => String(c.id) === String(item.id) || String(c.id) === String(item.catalogoId));
    if (catItem) {
      catItem.preco = val;
      catItem.ultimoPreco = val;
      if (redeRef && redeRef !== 'todos' && redeRef !== 'nenhum') {
        if (!catItem.precosMercados) catItem.precosMercados = {};
        catItem.precosMercados[redeRef] = val;
      }
    }
    salvarEstado(true);
    atualizarCardResumo();
  }
}

function removerItem(id, dispararUndo = true) {
  const index = AppState.listaAtiva.findIndex(i => String(i.id) === String(id));
  const itemRemovido = index >= 0 ? AppState.listaAtiva[index] : null;
  if (!itemRemovido) return;

  const nomeItem = itemRemovido.nome || 'Item';
  const catItem = itemRemovido.compraRapida ? '⚡ COMPRA RÁPIDA / EMERGENCIAL' : (itemRemovido.categoria || 'Diversos');
  const catId = itemRemovido.catalogoId || itemRemovido.id;

  // Desmarca apenas a seção correspondente (Compra Rápida ou Lista de Compras), sem misturar uma com a outra
  const prod = AppState.catalogo.find(p => String(p.id) === String(catId) || `item_despensa_${p.id}` === String(id));
  const qtdeRemovida = itemRemovido.qtde || (prod && (itemRemovido.compraRapida ? prod.qtdeCR : prod.qtde)) || 1;
  const nomeCurtoRemovido = (nomeItem || '').split('(')[0].trim();
  if (prod) {
    if (itemRemovido.compraRapida) {
      prod.compraRapida = false;
      prod.compradoCR = false;
      prod.compradoPorCR = null;
      prod.compradoEmCR = null;
      prod.precoRegistradoCR = 0;
      if (typeof estadoCompraRapida !== 'undefined' && estadoCompraRapida.selecionadosTemp) {
        estadoCompraRapida.selecionadosTemp.delete(String(prod.id));
      }
      registrarTimestampModificacaoItem('cr_item_' + prod.id);
    } else {
      prod.selecionado = false;
      prod.comprado = false;
      prod.novoPedidoCasa = false;
      prod.precoRegistradoMercado = 0;
    }
    registrarTimestampModificacaoItem(prod.id);
  }
  if (itemRemovido.compraRapida) {
    registrarEventoSincronizacao('desistiu_cr', [`${nomeCurtoRemovido} (${qtdeRemovida}x)`]);
  } else {
    registrarEventoSincronizacao('desistiu', [`${nomeCurtoRemovido} (${qtdeRemovida}x)`]);
  }
  AppState.listaAtiva = AppState.listaAtiva.filter(i => String(i.id) !== String(id));
  if (typeof forcarSincronizacaoImediataNuvem === 'function') {
    forcarSincronizacaoImediataNuvem();
  } else {
    salvarEstado(true);
  }
  renderizarListaCompras();
  renderizarDespensa();
  atualizarCardResumo();
  atualizarContadorSidebarMontar();
  if (typeof atualizarBadgeCompraRapida === 'function') atualizarBadgeCompraRapida();
  if (catItem) atualizarBalaoTotalCategoria(catItem);

  if (dispararUndo) {
    exibirToastDesfazer(nomeItem, 'compras', {
      item: { ...itemRemovido },
      index: index,
      catalogoId: catId
    });
  }
}

// =========================================================================
// SISTEMA DE RE.UNDO / DESFAZER EXCLUSÃO (BOTÃO VOLTAR ↩️ COM 7 SEGUNDOS)
// =========================================================================
let itemParaDesfazer = null;
let timerDesfazer = null;

function exibirToastDesfazer(nomeItem, tipo, payload) {
  itemParaDesfazer = {
    tipo: tipo, // 'compras' ou 'catalogo'
    payload: payload,
    nome: nomeItem
  };

  let toast = document.getElementById('toast-desfazer-flutuante');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'toast-desfazer-flutuante';
    toast.className = 'toast-desfazer-flutuante';
    document.body.appendChild(toast);
  }

  if (timerDesfazer) {
    clearTimeout(timerDesfazer);
    timerDesfazer = null;
  }

  toast.innerHTML = `
    <div class="toast-desfazer-conteudo">
      <span class="toast-desfazer-msg">🗑️ "${nomeItem}" apagado</span>
      <button type="button" class="btn-toast-desfazer" onclick="executarDesfazerExclusao(event)" title="Recuperar item apagado">
        <span class="ico-voltar-undo">↩️</span> Desfazer
      </button>
    </div>
    <div class="toast-desfazer-barra-tempo"></div>
  `;

  toast.classList.remove('visivel');
  void toast.offsetWidth; // Força reflow para reiniciar a animação de contagem de 7s
  toast.classList.add('visivel');

  // Se não clicar em até 7 segundos, cancela o desfazer ("já era")
  timerDesfazer = setTimeout(() => {
    toast.classList.remove('visivel');
    itemParaDesfazer = null;
    timerDesfazer = null;
  }, 7000);
}

function executarDesfazerExclusao(event) {
  if (event) {
    event.stopPropagation();
    event.preventDefault();
  }

  if (!itemParaDesfazer) return;

  if (timerDesfazer) {
    clearTimeout(timerDesfazer);
    timerDesfazer = null;
  }

  const toast = document.getElementById('toast-desfazer-flutuante');
  if (toast) toast.classList.remove('visivel');

  const { tipo, payload, nome } = itemParaDesfazer;
  itemParaDesfazer = null;

  if (tipo === 'compras') {
    if (payload.item) {
      const existe = AppState.listaAtiva.some(i => String(i.id) === String(payload.item.id));
      if (!existe) {
        if (typeof payload.index === 'number' && payload.index >= 0 && payload.index <= AppState.listaAtiva.length) {
          AppState.listaAtiva.splice(payload.index, 0, payload.item);
        } else {
          AppState.listaAtiva.push(payload.item);
        }
      }
    }
    if (payload.catalogoId) {
      const prod = AppState.catalogo.find(p => String(p.id) === String(payload.catalogoId));
      if (prod) {
        if (payload.item && payload.item.compraRapida) {
          prod.compraRapida = true;
          if (payload.item.qtde) prod.qtdeCR = payload.item.qtde;
        } else {
          prod.selecionado = true;
          if (payload.item && payload.item.qtde) prod.qtde = payload.item.qtde;
        }
        registrarTimestampModificacaoItem(prod.id);
      }
    }
  } else if (tipo === 'catalogo') {
    if (payload.produto) {
      if (AppState.itensExcluidos) {
        AppState.itensExcluidos = AppState.itensExcluidos.filter(n => n !== payload.produto.nome.toLowerCase().trim());
      }
      const existeCat = AppState.catalogo.some(p => String(p.id) === String(payload.produto.id));
      if (!existeCat) {
        if (typeof payload.index === 'number' && payload.index >= 0 && payload.index <= AppState.catalogo.length) {
          AppState.catalogo.splice(payload.index, 0, payload.produto);
        } else {
          AppState.catalogo.push(payload.produto);
        }
      }
      if (payload.estavaNaLista && payload.itemLista) {
        const existeLista = AppState.listaAtiva.some(i => String(i.id) === String(payload.itemLista.id));
        if (!existeLista) {
          AppState.listaAtiva.push(payload.itemLista);
        }
      }
    }
  } else if (tipo === 'catalogo_lote' && payload && Array.isArray(payload.itens)) {
    payload.itens.forEach(entry => {
      if (!entry || !entry.produto) return;
      const nomeNorm = (entry.produto.nome || '').toLowerCase().trim();
      if (AppState.itensExcluidos) {
        AppState.itensExcluidos = AppState.itensExcluidos.filter(n => n !== nomeNorm);
      }
      const existeCat = AppState.catalogo.some(p => String(p.id) === String(entry.produto.id));
      if (!existeCat) {
        if (typeof entry.index === 'number' && entry.index >= 0 && entry.index <= AppState.catalogo.length) {
          AppState.catalogo.splice(entry.index, 0, entry.produto);
        } else {
          AppState.catalogo.push(entry.produto);
        }
      }
      if (entry.estavaNaLista && entry.itemLista) {
        const existeLista = AppState.listaAtiva.some(i => String(i.id) === String(entry.itemLista.id));
        if (!existeLista) {
          AppState.listaAtiva.push(entry.itemLista);
        }
      }
    });
    atualizarBadgeItensExcluidosHeader();
  }

  salvarEstado(true);
  renderizarListaCompras();
  renderizarDespensa();
  atualizarCardResumo();
}

// =========================================================================
// ESCALA DE FONTE DOS CARDS E PREÇOS (BOTÕES 'a' E 'A' NO CABEÇALHO)
// =========================================================================
const ESCALAS_FONTE_CARDS = [
  { nomeRem: '0.65rem', montarRem: '0.62rem', label: 'Muito Pequena (75%)' },
  { nomeRem: '0.74rem', montarRem: '0.70rem', label: 'Pequena (88%)' },
  { nomeRem: '0.82rem', montarRem: '0.78rem', label: 'Padrão (100%)' },
  { nomeRem: '0.96rem', montarRem: '0.90rem', label: 'Média (115%)' },
  { nomeRem: '1.12rem', montarRem: '1.04rem', label: 'Grande (130%)' },
  { nomeRem: '1.28rem', montarRem: '1.18rem', label: 'Muito Grande (145%)' },
  { nomeRem: '1.45rem', montarRem: '1.32rem', label: 'Extra Grande (165%)' }
];
let indiceFonteCards = 2; // Padrão: 100%

function inicializarEscalaFonteCards() {
  const salvo = localStorage.getItem('escala_fonte_cards') || localStorage.getItem('escala_fonte_montar');
  if (salvo !== null) {
    const idx = parseInt(salvo, 10);
    if (!isNaN(idx) && idx >= 0 && idx < ESCALAS_FONTE_CARDS.length) {
      indiceFonteCards = idx;
    }
  }
  aplicarEscalaFonteCards(false);
  inicializarControleDeslizanteFonteA();
}

function definirIndiceFonteCards(novoIndice, mostrarToast = false) {
  const idxClamped = Math.max(0, Math.min(ESCALAS_FONTE_CARDS.length - 1, parseInt(novoIndice, 10)));
  if (isNaN(idxClamped)) return;
  if (idxClamped === indiceFonteCards && !mostrarToast) {
    atualizarVisualPopoverSliderFonte();
    return;
  }
  indiceFonteCards = idxClamped;
  aplicarEscalaFonteCards(mostrarToast);
  atualizarVisualPopoverSliderFonte();
}

let popoverSliderFonteState = { el: null, triggerEl: null, timerAutoFechar: null };

function fecharPopoverSliderFonte() {
  if (popoverSliderFonteState.timerAutoFechar) {
    clearTimeout(popoverSliderFonteState.timerAutoFechar);
    popoverSliderFonteState.timerAutoFechar = null;
  }
  if (popoverSliderFonteState.el) {
    popoverSliderFonteState.el.remove();
    popoverSliderFonteState.el = null;
  }
  if (popoverSliderFonteState.triggerEl) {
    popoverSliderFonteState.triggerEl.classList.remove('slider-fonte-aberto');
    popoverSliderFonteState.triggerEl = null;
  }
}

function atualizarVisualPopoverSliderFonte() {
  if (!popoverSliderFonteState.el) return;
  const inputRange = popoverSliderFonteState.el.querySelector('#input-slider-fonte-popover');
  const labelEl = popoverSliderFonteState.el.querySelector('#label-slider-fonte-popover');
  if (inputRange) inputRange.value = String(indiceFonteCards);
  if (labelEl) {
    const esc = ESCALAS_FONTE_CARDS[indiceFonteCards] || ESCALAS_FONTE_CARDS[2];
    labelEl.textContent = esc.label;
  }
}

function abrirPopoverSliderFonte(triggerEl) {
  if (!triggerEl) return;
  if (popoverSliderFonteState.el && popoverSliderFonteState.triggerEl === triggerEl) {
    atualizarVisualPopoverSliderFonte();
    return;
  }
  fecharPopoverSliderFonte();

  const escalaAtual = ESCALAS_FONTE_CARDS[indiceFonteCards] || ESCALAS_FONTE_CARDS[2];
  const popover = document.createElement('div');
  popover.id = 'popover-slider-fonte-header';
  popover.className = 'popover-slider-fonte-header';
  popover.innerHTML = `
    <div class="popover-slider-fonte-topo">
      <span class="popover-slider-fonte-titulo">Tamanho da fonte</span>
      <span id="label-slider-fonte-popover" class="popover-slider-fonte-valor">${escapeHtml(escalaAtual.label)}</span>
    </div>
    <div class="popover-slider-fonte-linha">
      <button type="button" class="btn-slider-fonte-extremo menor" title="Diminuir fonte">a</button>
      <input type="range" id="input-slider-fonte-popover" class="input-slider-fonte-popover"
             min="0" max="${ESCALAS_FONTE_CARDS.length - 1}" step="1" value="${indiceFonteCards}">
      <button type="button" class="btn-slider-fonte-extremo maior" title="Aumentar fonte">A</button>
    </div>
  `;

  popover.addEventListener('pointerdown', (e) => {
    e.stopPropagation();
    if (popoverSliderFonteState.timerAutoFechar) {
      clearTimeout(popoverSliderFonteState.timerAutoFechar);
      popoverSliderFonteState.timerAutoFechar = null;
    }
  });

  const inputRange = popover.querySelector('#input-slider-fonte-popover');
  if (inputRange) {
    inputRange.addEventListener('input', (e) => {
      definirIndiceFonteCards(e.target.value, false);
    });
  }

  const btnMenor = popover.querySelector('.btn-slider-fonte-extremo.menor');
  if (btnMenor) {
    btnMenor.addEventListener('click', (e) => {
      e.stopPropagation();
      definirIndiceFonteCards(indiceFonteCards - 1, false);
    });
  }

  const btnMaior = popover.querySelector('.btn-slider-fonte-extremo.maior');
  if (btnMaior) {
    btnMaior.addEventListener('click', (e) => {
      e.stopPropagation();
      definirIndiceFonteCards(indiceFonteCards + 1, false);
    });
  }

  document.body.appendChild(popover);

  // Posiciona logo abaixo do botão A, sempre respeitando as bordas da tela
  const rect = triggerEl.getBoundingClientRect();
  const popRect = popover.getBoundingClientRect();
  const margem = 10;
  let left = rect.left + (rect.width / 2) - (popRect.width / 2);
  left = Math.max(margem, Math.min(left, window.innerWidth - popRect.width - margem));
  let top = rect.bottom + 8;
  if (top + popRect.height > window.innerHeight - margem) {
    top = Math.max(margem, rect.top - popRect.height - 8);
  }

  popover.style.left = `${Math.round(left)}px`;
  popover.style.top = `${Math.round(top)}px`;

  triggerEl.classList.add('slider-fonte-aberto');
  requestAnimationFrame(() => popover.classList.add('visivel'));

  popoverSliderFonteState = { el: popover, triggerEl, timerAutoFechar: null };
}

function inicializarControleDeslizanteFonteA() {
  if (window._controleDeslizanteFonteAInit) return;
  window._controleDeslizanteFonteAInit = true;

  let pressFonte = null;

  document.addEventListener('pointerdown', (e) => {
    const trigger = e.target.closest('.btn-fonte-slider-trigger');
    if (trigger) {
      if (e.pointerType === 'mouse' && e.button !== 0) return;
      e.preventDefault();
      e.stopPropagation();

      const jaEstavaAberto = !!(popoverSliderFonteState.el && popoverSliderFonteState.triggerEl === trigger);
      if (popoverSliderFonteState.timerAutoFechar) {
        clearTimeout(popoverSliderFonteState.timerAutoFechar);
        popoverSliderFonteState.timerAutoFechar = null;
      }

      pressFonte = {
        pointerId: e.pointerId,
        trigger,
        startX: e.clientX,
        startIndice: indiceFonteCards,
        jaEstavaAberto,
        abriuNoHold: false,
        arrastou: false,
        timerHold: null
      };

      // Ao segurar (~180ms), abre o slider horizontal imediatamente
      pressFonte.timerHold = setTimeout(() => {
        if (!pressFonte || pressFonte.pointerId !== e.pointerId) return;
        pressFonte.abriuNoHold = true;
        abrirPopoverSliderFonte(trigger);
        if (typeof navigator !== 'undefined' && typeof navigator.vibrate === 'function') {
          try { navigator.vibrate(15); } catch (err) {}
        }
      }, 180);
      return;
    }

    // Fechar slider ao tocar/clicar fora dele
    if (popoverSliderFonteState.el && !e.target.closest('#popover-slider-fonte-header')) {
      fecharPopoverSliderFonte();
    }
  });

  window.addEventListener('pointermove', (e) => {
    if (!pressFonte || pressFonte.pointerId !== e.pointerId) return;
    const dx = e.clientX - pressFonte.startX;
    if (!pressFonte.arrastou && Math.abs(dx) > 6) {
      pressFonte.arrastou = true;
      if (pressFonte.timerHold) {
        clearTimeout(pressFonte.timerHold);
        pressFonte.timerHold = null;
      }
      abrirPopoverSliderFonte(pressFonte.trigger);
    }

    if (pressFonte.arrastou) {
      // Arrastar para a direita aumenta, para a esquerda diminui (26px por nível)
      const deltaNiveis = Math.round(dx / 26);
      const novoIdx = Math.max(0, Math.min(ESCALAS_FONTE_CARDS.length - 1, pressFonte.startIndice + deltaNiveis));
      definirIndiceFonteCards(novoIdx, false);
    }
  }, { passive: true });

  function finalizarPressFonte(e) {
    if (!pressFonte || pressFonte.pointerId !== e.pointerId) return;
    const estado = pressFonte;
    if (estado.timerHold) clearTimeout(estado.timerHold);
    pressFonte = null;

    if (estado.arrastou) {
      // Usuário segurou e já arrastou para escolher: fecha suavemente após mostrar o nível
      popoverSliderFonteState.timerAutoFechar = setTimeout(() => {
        fecharPopoverSliderFonte();
      }, 450);
    } else if (estado.abriuNoHold) {
      // Segurou para abrir o slider e soltou: mantém aberto para puxar a bolinha para esq/dir
      abrirPopoverSliderFonte(estado.trigger);
    } else {
      // Toque rápido no A: alterna abrir/fechar o slider
      if (estado.jaEstavaAberto) {
        fecharPopoverSliderFonte();
      } else {
        abrirPopoverSliderFonte(estado.trigger);
      }
    }
  }

  window.addEventListener('pointerup', finalizarPressFonte);
  window.addEventListener('pointercancel', (e) => {
    if (!pressFonte || pressFonte.pointerId !== e.pointerId) return;
    if (pressFonte.timerHold) clearTimeout(pressFonte.timerHold);
    pressFonte = null;
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && popoverSliderFonteState.el) {
      fecharPopoverSliderFonte();
    }
  });
}

function aplicarEscalaFonteCards(mostrarToast = false) {
  const escala = ESCALAS_FONTE_CARDS[indiceFonteCards] || ESCALAS_FONTE_CARDS[2];
  
  // Apenas modifica a fonte do título/nome dos cards; o restante permanece travado e fixo
  document.documentElement.style.setProperty('--fonte-card-nome', escala.nomeRem);
  document.documentElement.style.setProperty('--fonte-montar', escala.montarRem);

  const vLista = document.getElementById('view-lista');
  if (vLista) {
    vLista.style.setProperty('--fonte-card-nome', escala.nomeRem);
  }
  const vDespensa = document.getElementById('view-despensa');
  if (vDespensa) {
    vDespensa.style.setProperty('--fonte-montar', escala.montarRem);
    vDespensa.style.setProperty('--fonte-card-nome', escala.nomeRem);
  }
  const modalCR = document.getElementById('modal-compra-rapida');
  if (modalCR) {
    modalCR.style.setProperty('--fonte-card-nome', escala.nomeRem);
  }

  try {
    localStorage.setItem('escala_fonte_cards', indiceFonteCards);
    localStorage.setItem('escala_fonte_montar', indiceFonteCards);
  } catch (e) {}

  if (mostrarToast) {
    mostrarNotificacaoToast(`🔤 Tamanho do Título do Card: ${escala.label}`);
  }
}

function ajustarFonteCards(direcao) {
  const novoIndice = indiceFonteCards + direcao;
  if (novoIndice < 0) {
    mostrarNotificacaoToast('Tamanho mínimo de fonte atingido');
    return;
  }
  if (novoIndice >= ESCALAS_FONTE_CARDS.length) {
    mostrarNotificacaoToast('Tamanho máximo de fonte atingido');
    return;
  }
  indiceFonteCards = novoIndice;
  aplicarEscalaFonteCards(true);
}

// Aliases para manter compatibilidade
function inicializarEscalaFonteMontar() {
  inicializarEscalaFonteCards();
}

function ajustarFonteMontarLista(direcao) {
  ajustarFonteCards(direcao);
}

// =========================================================================
// ARRASTAR PARA A ESQUERDA PARA DELETAR ITEM DA COMPRA (SWIPE TO DELETE)
// =========================================================================
function inicializarSwipeDeleteMobile() {
  function configurarContainerSwipe(containerId, seletorItem, prefixoId, callbackExcluir) {
    const container = document.getElementById(containerId);
    if (!container) return;

    let gestureState = null;

    function resetarElem(elem) {
      if (!elem) return;
      elem.classList.remove('arrastando-swipe', 'pronto-deletar-swipe');
      elem.style.transition = 'transform 0.22s cubic-bezier(0.175, 0.885, 0.32, 1.275), background-color 0.22s ease';
      elem.style.transform = 'translateX(0)';
      setTimeout(() => {
        if (elem) {
          elem.style.transition = '';
          elem.style.transform = '';
        }
      }, 230);
    }

    function executarExclusaoAnimada(elem, itemId) {
      if (!elem || !itemId) return;
      elem.classList.remove('arrastando-swipe', 'pronto-deletar-swipe');
      elem.classList.add('deletando-swipe');
      elem.style.transition = 'transform 0.2s cubic-bezier(0.2, 0.8, 0.2, 1), opacity 0.2s ease-out';
      elem.style.transform = 'translateX(-115%)';
      elem.style.opacity = '0';

      setTimeout(() => {
        elem.style.transition = 'max-height 0.18s ease-in-out, height 0.18s ease-in-out, padding 0.18s ease-in-out, margin 0.18s ease-in-out';
        elem.style.maxHeight = '0px';
        elem.style.height = '0px';
        elem.style.minHeight = '0px';
        elem.style.paddingTop = '0px';
        elem.style.paddingBottom = '0px';
        elem.style.marginTop = '0px';
        elem.style.marginBottom = '0px';
        elem.style.border = 'none';
        elem.style.overflow = 'hidden';

        setTimeout(() => {
          callbackExcluir(itemId);
        }, 180);
      }, 200);
    }

    // --- SUPORTE A TOQUE MOBILE ---
    container.addEventListener('touchstart', (e) => {
      if (e.touches.length > 1) return;
      if (containerId === 'despensa-grid-container' && !ehUsuarioAdmin()) return;
      if (e.target.closest('button, input, select, a, .contador-qtde, .contador-qtde-tabela, .btn-mic-preco-verde, .badge-preco-real, .btn-favorito-item, .btn-editar-despensa, .btn-excluir-despensa-admin, .item-check-btn, .check-item-comprado')) {
        return;
      }

      const elem = e.target.closest(seletorItem);
      if (!elem) return;

      gestureState = {
        elem: elem,
        itemId: elem.id ? elem.id.replace(prefixoId, '') : null,
        startX: e.touches[0].clientX,
        startY: e.touches[0].clientY,
        startTime: Date.now(),
        diffX: 0,
        diffY: 0,
        isSwiping: false,
        directionLocked: false
      };
    }, { passive: true });

    container.addEventListener('touchmove', (e) => {
      if (!gestureState || !gestureState.elem) return;

      const currentX = e.touches[0].clientX;
      const currentY = e.touches[0].clientY;
      gestureState.diffX = currentX - gestureState.startX;
      gestureState.diffY = currentY - gestureState.startY;

      if (!gestureState.directionLocked) {
        const absX = Math.abs(gestureState.diffX);
        const absY = Math.abs(gestureState.diffY);

        if (absX > 6 || absY > 6) {
          if (gestureState.diffX < -5 && absX >= absY * 0.55) {
            gestureState.directionLocked = true;
            gestureState.isSwiping = true;
            gestureState.elem.classList.add('arrastando-swipe');
            houveArrastoRecente = true;
          } else if (absY > 12 && absY > absX * 1.5) {
            gestureState = null;
            return;
          }
        }
      }

      if (gestureState && gestureState.isSwiping) {
        if (e.cancelable) e.preventDefault();

        let translateX = gestureState.diffX;
        if (translateX > 0) translateX = 0;
        if (translateX < -130) {
          translateX = -130 + (translateX + 130) * 0.3;
        }

        gestureState.elem.style.transform = `translateX(${translateX}px)`;

        if (translateX < -65) {
          gestureState.elem.classList.add('pronto-deletar-swipe');
        } else {
          gestureState.elem.classList.remove('pronto-deletar-swipe');
        }
      }
    }, { passive: false });

    function finalizarTouch() {
      if (!gestureState || !gestureState.elem) return;
      const { elem, itemId, diffX, startTime, isSwiping } = gestureState;
      gestureState = null;

      if (!isSwiping) return;

      setTimeout(() => { houveArrastoRecente = false; }, 350);

      const elapsed = Date.now() - startTime;
      const velocity = Math.abs(diffX) / (elapsed || 1);
      const deveExcluir = diffX < -65 || (diffX < -32 && velocity > 0.38);

      if (deveExcluir && itemId) {
        executarExclusaoAnimada(elem, itemId);
      } else {
        resetarElem(elem);
      }
    }

    container.addEventListener('touchend', finalizarTouch);
    container.addEventListener('touchcancel', finalizarTouch);

    // --- SUPORTE A MOUSE NO PC ---
    let mouseState = null;

    container.addEventListener('mousedown', (e) => {
      if (e.button !== 0) return;
      if (containerId === 'despensa-grid-container' && !ehUsuarioAdmin()) return;
      if (e.target.closest('button, input, select, a, .contador-qtde, .contador-qtde-tabela, .btn-mic-preco-verde, .badge-preco-real, .btn-favorito-item, .btn-editar-despensa, .btn-excluir-despensa-admin, .item-check-btn, .check-item-comprado')) {
        return;
      }
      const elem = e.target.closest(seletorItem);
      if (!elem) return;

      mouseState = {
        elem: elem,
        itemId: elem.id ? elem.id.replace(prefixoId, '') : null,
        startX: e.clientX,
        startY: e.clientY,
        startTime: Date.now(),
        diffX: 0,
        diffY: 0,
        isSwiping: false,
        directionLocked: false
      };
    });

    window.addEventListener('mousemove', (e) => {
      if (!mouseState || !mouseState.elem) return;

      mouseState.diffX = e.clientX - mouseState.startX;
      mouseState.diffY = e.clientY - mouseState.startY;

      if (!mouseState.directionLocked) {
        const absX = Math.abs(mouseState.diffX);
        const absY = Math.abs(mouseState.diffY);

        if (absX > 6 || absY > 6) {
          if (mouseState.diffX < -5 && absX >= absY * 0.55) {
            mouseState.directionLocked = true;
            mouseState.isSwiping = true;
            mouseState.elem.classList.add('arrastando-swipe');
            houveArrastoRecente = true;
          } else if (absY > 15 && absY > absX * 1.5) {
            mouseState = null;
            return;
          }
        }
      }

      if (mouseState && mouseState.isSwiping) {
        let translateX = mouseState.diffX;
        if (translateX > 0) translateX = 0;
        if (translateX < -130) {
          translateX = -130 + (translateX + 130) * 0.3;
        }
        mouseState.elem.style.transform = `translateX(${translateX}px)`;

        if (translateX < -65) {
          mouseState.elem.classList.add('pronto-deletar-swipe');
        } else {
          mouseState.elem.classList.remove('pronto-deletar-swipe');
        }
      }
    });

    window.addEventListener('mouseup', () => {
      if (!mouseState || !mouseState.elem) return;
      const { elem, itemId, diffX, startTime, isSwiping } = mouseState;
      mouseState = null;

      if (!isSwiping) return;

      setTimeout(() => { houveArrastoRecente = false; }, 350);

      const elapsed = Date.now() - startTime;
      const velocity = Math.abs(diffX) / (elapsed || 1);
      const deveExcluir = diffX < -65 || (diffX < -32 && velocity > 0.38);

      if (deveExcluir && itemId) {
        executarExclusaoAnimada(elem, itemId);
      } else {
        resetarElem(elem);
      }
    });
  }

  // 1. Container de Compras (Aba Comprar)
  configurarContainerSwipe(
    'itens-lista-container',
    '.mcol-tr-item',
    'tr-item-',
    (itemId) => {
      removerItem(itemId, true);
    }
  );

  // 2. Container da Despensa (Aba Montar Lista)
  configurarContainerSwipe(
    'despensa-grid-container',
    '.item-card',
    'card-despensa-',
    (itemId) => {
      excluirItemDespensaDireto(itemId, true);
    }
  );
}

// Seleção Múltipla em Lote de Cards (Montar Lista e Comprar) + Redefinir Lista
const itensSelecionadosExclusaoLote = new Set();
let modoSelecaoMultiplaDespensa = false;

const itensSelecionadosComprar = new Set();
let modoSelecaoMultiplaComprar = false;

function alternarModoSelecaoHeaderAtivo(ativo) {
  if (AppState && AppState.abaAtiva === 'lista') {
    alternarModoSelecaoMultiplaComprar(ativo);
  } else if (AppState && AppState.abaAtiva === 'despensa') {
    alternarModoSelecaoMultiplaDespensa(ativo);
  }
}

function alternarModoSelecaoMultiplaDespensa(ativo) {
  modoSelecaoMultiplaDespensa = !!ativo;

  if (!modoSelecaoMultiplaDespensa) {
    itensSelecionadosExclusaoLote.clear();
    document.querySelectorAll('#view-despensa .item-card.marcado-excluir-lote').forEach(el => {
      el.classList.remove('marcado-excluir-lote');
    });
    if (typeof fecharPopoverFavoritoLongPress === 'function') {
      fecharPopoverFavoritoLongPress();
    }
  }

  const vDespensa = document.getElementById('view-despensa');
  if (vDespensa) {
    vDespensa.classList.toggle('modo-selecao-multipla-ativo', modoSelecaoMultiplaDespensa);
  }

  atualizarBotaoDeletarLoteHeader();
}

function alternarSelecaoLoteExclusaoDespensa(produtoId, checkboxEl) {
  const idStr = String(produtoId);
  const marcado = checkboxEl ? !!checkboxEl.checked : !itensSelecionadosExclusaoLote.has(idStr);
  if (marcado) {
    itensSelecionadosExclusaoLote.add(idStr);
  } else {
    itensSelecionadosExclusaoLote.delete(idStr);
  }
  const cardEl = document.getElementById(`card-despensa-${idStr}`);
  if (cardEl) {
    cardEl.classList.toggle('marcado-excluir-lote', marcado);
  }
  atualizarBotaoDeletarLoteHeader();
}

function alternarModoSelecaoMultiplaComprar(ativo) {
  modoSelecaoMultiplaComprar = !!ativo;

  if (!modoSelecaoMultiplaComprar) {
    itensSelecionadosComprar.clear();
    document.querySelectorAll('#view-lista .mcol-tr-item.marcado-selecao-comprar').forEach(el => {
      el.classList.remove('marcado-selecao-comprar');
    });
    if (typeof fecharPopoverAcaoComprar === 'function') {
      fecharPopoverAcaoComprar();
    }
  }

  const vLista = document.getElementById('view-lista');
  if (vLista) {
    vLista.classList.toggle('modo-selecao-comprar-ativo', modoSelecaoMultiplaComprar);
  }

  atualizarBotaoDeletarLoteHeader();
}

function alternarSelecaoCardComprar(itemId) {
  const idStr = String(itemId);
  const marcado = !itensSelecionadosComprar.has(idStr);
  if (marcado) {
    itensSelecionadosComprar.add(idStr);
  } else {
    itensSelecionadosComprar.delete(idStr);
  }
  const trEl = document.getElementById(`tr-item-${idStr}`);
  if (trEl) {
    trEl.classList.toggle('marcado-selecao-comprar', marcado);
  }
  atualizarBotaoDeletarLoteHeader();
}

function aoClicarLimparComprasSelecionadas(btnEl, event) {
  if (event) event.stopPropagation();
  animarCliqueBotaoTopoDespensa(btnEl);

  const ids = Array.from(itensSelecionadosComprar);
  if (ids.length < 2) return;

  const setIds = new Set(ids.map(String));
  const nomesRemovidos = [];
  let qtdRemovidos = 0;

  (AppState.listaAtiva || []).forEach(item => {
    if (!setIds.has(String(item.id))) return;
    qtdRemovidos++;
    const catId = item.catalogoId || String(item.id).replace(/^cr_item_/, '');
    const prod = (AppState.catalogo || []).find(p => String(p.id) === String(catId) || `item_despensa_${p.id}` === String(item.id));
    if (prod) {
      if (item.compraRapida) {
        prod.compraRapida = false;
        prod.compradoCR = false;
        prod.compradoPorCR = null;
        prod.compradoEmCR = null;
        prod.precoRegistradoCR = 0;
        if (typeof estadoCompraRapida !== 'undefined' && estadoCompraRapida.selecionadosTemp) {
          estadoCompraRapida.selecionadosTemp.delete(String(prod.id));
        }
        registrarTimestampModificacaoItem('cr_item_' + prod.id);
      } else {
        prod.selecionado = false;
        prod.comprado = false;
        prod.novoPedidoCasa = false;
        prod.precoRegistradoMercado = 0;
        prod._compradoExplicitoListaNormal = false;
        prod.compradoPor = null;
        prod.compradoEm = null;
      }
      registrarTimestampModificacaoItem(prod.id);
    }
    nomesRemovidos.push(item.nome || 'Item');
  });

  AppState.listaAtiva = (AppState.listaAtiva || []).filter(i => !setIds.has(String(i.id)));
  if (nomesRemovidos.length > 0) {
    registrarEventoSincronizacao('desistiu', nomesRemovidos);
  }

  itensSelecionadosComprar.clear();
  modoSelecaoMultiplaComprar = false;
  const vLista = document.getElementById('view-lista');
  if (vLista) vLista.classList.remove('modo-selecao-comprar-ativo');

  if (typeof forcarSincronizacaoImediataNuvem === 'function') {
    forcarSincronizacaoImediataNuvem();
  } else {
    salvarEstado(true);
  }

  renderizarListaCompras();
  renderizarDespensa();
  atualizarCardResumo();
  atualizarContadorSidebarMontar();
  if (typeof atualizarBadgeCompraRapida === 'function') atualizarBadgeCompraRapida();
  atualizarBotaoDeletarLoteHeader();

  mostrarNotificacaoToast(`🗑️ ${qtdRemovidos} compras removidas!`);
}

// Redefinir Lista (aba Criar Lista -> ícone no cabeçalho -> modal SIM / NÃO)
function abrirModalRedefinirLista() {
  const modal = document.getElementById('modal-confirm-redefinir-lista');
  if (modal) modal.style.display = 'flex';
}

function confirmarRedefinirListaDesmarcarTudo() {
  fecharModal('modal-confirm-redefinir-lista');

  (AppState.catalogo || []).forEach(p => {
    p.selecionado = false;
    p.comprado = false;
    p._compradoExplicitoListaNormal = false;
    p.compradoPor = null;
    p.compradoPorIcone = null;
    p.compradoEm = null;
    p.novoPedidoCasa = false;
    p.precoRegistradoMercado = 0;
    p.compraRapida = false;
    p.compradoCR = false;
    p.compradoPorCR = null;
    p.compradoEmCR = null;
    p.precoRegistradoCR = 0;
  });

  AppState.listaAtiva = [];
  if (typeof estadoCompraRapida !== 'undefined' && estadoCompraRapida.selecionadosTemp) {
    estadoCompraRapida.selecionadosTemp.clear();
  }
  itensSelecionadosExclusaoLote.clear();
  modoSelecaoMultiplaDespensa = false;
  itensSelecionadosComprar.clear();
  modoSelecaoMultiplaComprar = false;
  const vDespensa = document.getElementById('view-despensa');
  if (vDespensa) vDespensa.classList.remove('modo-selecao-multipla-ativo');

  if (typeof forcarSincronizacaoImediataNuvem === 'function') {
    forcarSincronizacaoImediataNuvem();
  } else {
    salvarEstado(true);
  }

  renderizarTudo();
  atualizarContadorSidebarMontar();
  if (typeof atualizarBadgeCompraRapida === 'function') atualizarBadgeCompraRapida();
  atualizarBotaoDeletarLoteHeader();

  mostrarNotificacaoToast('↺ Lista redefinida! Todos os itens foram desmarcados.');
}

// =========================================================================
// ABA COMPRAR: LONG-PRESS 0,5s (ADD FAVORITO / SALVAR LISTA)
// =========================================================================
let estadoPressComprar = null;
let bloquearClickComprarAte = 0;
let popoverAcaoComprarState = { el: null, rowEl: null, itemId: null };
let idsCatalogoPendentesSalvarLista = [];

function fecharPopoverAcaoComprar() {
  if (popoverAcaoComprarState.el) {
    popoverAcaoComprarState.el.remove();
    popoverAcaoComprarState.el = null;
  }
  if (popoverAcaoComprarState.rowEl) {
    popoverAcaoComprarState.rowEl.classList.remove('row-alvo-comprar-lp');
    popoverAcaoComprarState.rowEl = null;
  }
  popoverAcaoComprarState.itemId = null;
}

function resolverProdutosAlvoComprar(itemId) {
  const idsLista = (modoSelecaoMultiplaComprar && itensSelecionadosComprar.size > 0)
    ? Array.from(itensSelecionadosComprar)
    : [String(itemId)];

  const produtos = [];
  const vistos = new Set();
  idsLista.forEach(lid => {
    const itemLista = (AppState.listaAtiva || []).find(i => String(i.id) === String(lid));
    if (!itemLista) return;
    const catId = String(itemLista.catalogoId || String(itemLista.id).replace(/^cr_item_/, ''));
    const prod = (AppState.catalogo || []).find(p => String(p.id) === catId || String(p.id) === String(itemLista.id));
    const alvo = prod || itemLista;
    const chave = String(alvo.id);
    if (!vistos.has(chave)) {
      vistos.add(chave);
      produtos.push({ prod, itemLista, idCat: prod ? String(prod.id) : catId, nome: (prod && prod.nome) || itemLista.nome });
    }
  });
  return produtos;
}

function executarAddFavoritoComprarLongPress(itemId, event) {
  if (event) {
    event.stopPropagation();
    event.preventDefault();
  }
  bloquearClickComprarAte = Date.now() + 450;
  fecharPopoverAcaoComprar();

  const alvos = resolverProdutosAlvoComprar(itemId);
  let adicionados = 0;
  alvos.forEach(({ prod, itemLista, idCat }) => {
    const jaFav = (prod && !!prod.favorito) || (itemLista && !!itemLista.favorito);
    if (jaFav) return; // Se já estiver nos favoritos, não vai de novo!
    if (prod) prod.favorito = true;
    if (itemLista) itemLista.favorito = true;
    adicionados++;

    [`btn-fav-despensa-${idCat}`, `btn-fav-lista-${idCat}`, `btn-fav-lista-${itemLista && itemLista.id}`].forEach(idBtn => {
      const btnFav = document.getElementById(idBtn);
      if (btnFav) {
        btnFav.classList.add('ativo');
        btnFav.title = 'Remover dos favoritos';
        const svg = btnFav.querySelector('svg');
        if (svg) {
          svg.setAttribute('fill', '#F59E0B');
          svg.setAttribute('stroke', '#D97706');
        }
      }
    });
  });

  if (adicionados > 0) {
    salvarEstado(true);
    mostrarNotificacaoToast(adicionados === 1 ? '⭐ 1 item adicionado aos favoritos!' : `⭐ ${adicionados} itens adicionados aos favoritos!`);
  } else {
    mostrarNotificacaoToast('⭐ Já está nos favoritos!');
  }

  if (modoSelecaoMultiplaComprar) {
    alternarModoSelecaoMultiplaComprar(false);
  }
}

function abrirModalSalvarItensEmLista(itemId, event) {
  if (event) {
    event.stopPropagation();
    event.preventDefault();
  }
  bloquearClickComprarAte = Date.now() + 450;
  fecharPopoverAcaoComprar();

  const alvos = resolverProdutosAlvoComprar(itemId);
  if (alvos.length === 0) return;

  idsCatalogoPendentesSalvarLista = alvos.map(a => a.idCat).filter(Boolean);

  const resumoEl = document.getElementById('salvar-itens-lista-resumo');
  if (resumoEl) {
    if (alvos.length === 1) {
      const nomeCurto = (typeof obterNomeResumido === 'function') ? obterNomeResumido(alvos[0].nome) : alvos[0].nome;
      resumoEl.innerHTML = `Escolha a lista para salvar <strong>${escapeHtml(nomeCurto)}</strong> (pode estar em várias listas):`;
    } else {
      resumoEl.innerHTML = `Escolha a lista para salvar <strong>${alvos.length} produtos selecionados</strong>:`;
    }
  }

  const container = document.getElementById('salvar-itens-lista-existentes');
  if (container) {
    const listas = Array.isArray(AppState.listasSalvasNuvem) ? AppState.listasSalvasNuvem : [];
    if (listas.length === 0) {
      container.innerHTML = '<div class="salvar-itens-vazio">Nenhuma lista salva ainda. Digite um nome abaixo para criar a primeira!</div>';
    } else {
      container.innerHTML = listas.map(l => {
        const qtd = Array.isArray(l.ids) ? l.ids.length : 0;
        return `
          <button type="button" class="btn-escolher-lista-destino" onclick="adicionarItensAListaSalvaExistente('${l.id}')">
            <span class="btn-lista-dest-nome">${l.tipo === 'catalogo_montar' ? '📋' : '☁️'} ${escapeHtml(l.nome || 'Minha Lista')}</span>
            <span class="btn-lista-dest-qtd">${qtd} itens • + Salvar</span>
          </button>
        `;
      }).join('');
    }
  }

  const inputNova = document.getElementById('input-nova-lista-de-comprar');
  if (inputNova) inputNova.value = '';

  const modal = document.getElementById('modal-salvar-itens-em-lista');
  if (modal) modal.style.display = 'flex';
}

function adicionarItensAListaSalvaExistente(listaId) {
  const lista = (AppState.listasSalvasNuvem || []).find(l => l.id === listaId);
  if (!lista) return;
  if (!Array.isArray(lista.ids)) lista.ids = [];
  if (!lista.itensDetalhes) lista.itensDetalhes = {};
  if (!Array.isArray(lista.itensSnapshot)) lista.itensSnapshot = [];
  if (!Array.isArray(lista.itensCustom)) lista.itensCustom = [];

  let inseridos = 0;
  idsCatalogoPendentesSalvarLista.forEach(idCat => {
    const idStr = String(idCat);
    if (!lista.ids.map(String).includes(idStr)) {
      lista.ids.push(idStr);
      inseridos++;
    }
    const prod = (AppState.catalogo || []).find(p => String(p.id) === idStr);
    if (prod) {
      lista.itensDetalhes[idStr] = {
        qtde: prod.qtde || 1,
        marca: prod.marca || null,
        favorito: !!prod.favorito
      };
      if (!lista.itensSnapshot.some(s => String(s.id) === idStr)) {
        lista.itensSnapshot.push({
          id: prod.id,
          nome: prod.nome,
          categoria: prod.categoria || 'Diversos',
          icone: prod.icone || 'diversos',
          precoMedioDF: prod.precoMedioDF || prod.preco || 0,
          ultimoPreco: prod.ultimoPreco || prod.preco || 0,
          qtde: prod.qtde || 1,
          marca: prod.marca || null,
          favorito: !!prod.favorito
        });
      }
    }
  });

  localStorage.setItem('listas_salvas_nuvem_v1', JSON.stringify(AppState.listasSalvasNuvem));
  forcarSincronizacaoImediataNuvem();
  if (typeof renderizarListasSalvasNuvem === 'function') renderizarListasSalvasNuvem();

  fecharModal('modal-salvar-itens-em-lista');
  if (modoSelecaoMultiplaComprar) alternarModoSelecaoMultiplaComprar(false);

  mostrarNotificacaoToast(
    inseridos > 0
      ? `☁️ Salvo em "${lista.nome}" (${inseridos} ${inseridos === 1 ? 'item adicionado' : 'itens adicionados'})!`
      : `☁️ Item(s) já estavam em "${lista.nome}"!`
  );
}

function confirmarSalvarItensEmNovaLista() {
  const input = document.getElementById('input-nova-lista-de-comprar');
  let nome = input ? input.value.trim() : '';
  if (!nome) {
    const num = (Array.isArray(AppState.listasSalvasNuvem) ? AppState.listasSalvasNuvem.length : 0) + 1;
    nome = `Minha Lista #${num}`;
  }
  if (!Array.isArray(AppState.listasSalvasNuvem)) AppState.listasSalvasNuvem = [];

  const ids = [...idsCatalogoPendentesSalvarLista];
  const itensDetalhes = {};
  const itensSnapshot = [];
  const itensCustom = [];
  ids.forEach(idCat => {
    const prod = (AppState.catalogo || []).find(p => String(p.id) === String(idCat));
    if (!prod) return;
    itensDetalhes[prod.id] = { qtde: prod.qtde || 1, marca: prod.marca || null, favorito: !!prod.favorito };
    const snap = {
      id: prod.id,
      nome: prod.nome,
      categoria: prod.categoria || 'Diversos',
      icone: prod.icone || 'diversos',
      precoMedioDF: prod.precoMedioDF || prod.preco || 0,
      ultimoPreco: prod.ultimoPreco || prod.preco || 0,
      qtde: prod.qtde || 1,
      marca: prod.marca || null,
      favorito: !!prod.favorito
    };
    itensSnapshot.push(snap);
    if (!CATALOGO_PADRAO_EXPANDIDO.some(cp => cp.id === prod.id)) {
      itensCustom.push(snap);
    }
  });

  const agora = new Date();
  const dataFormatada = agora.toLocaleDateString('pt-BR') + ' às ' + agora.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });

  AppState.listasSalvasNuvem.unshift({
    id: 'nuvem_lista_' + Date.now(),
    nome,
    icone: '☁️',
    data: dataFormatada,
    timestamp: Date.now(),
    autor: AppState.usuarioAtivo || 'Irandy',
    ids,
    itensDetalhes,
    itensCustom,
    itensSnapshot
  });

  localStorage.setItem('listas_salvas_nuvem_v1', JSON.stringify(AppState.listasSalvasNuvem));
  forcarSincronizacaoImediataNuvem();
  if (typeof renderizarListasSalvasNuvem === 'function') renderizarListasSalvasNuvem();

  fecharModal('modal-salvar-itens-em-lista');
  if (modoSelecaoMultiplaComprar) alternarModoSelecaoMultiplaComprar(false);

  mostrarNotificacaoToast(`☁️ Lista "${nome}" salva na nuvem com ${ids.length} ${ids.length === 1 ? 'item' : 'itens'}!`);
}

function abrirPopoverAcaoComprar(rowEl, itemId) {
  fecharPopoverAcaoComprar();
  if (!rowEl || !itemId) return;

  const alvos = resolverProdutosAlvoComprar(itemId);
  if (alvos.length === 0) return;

  const naoFavoritosCount = alvos.filter(({ prod, itemLista }) => !((prod && prod.favorito) || (itemLista && itemLista.favorito))).length;
  const todosJaFavoritos = naoFavoritosCount === 0;
  const sufixoQtd = (modoSelecaoMultiplaComprar && alvos.length > 1) ? ` (${alvos.length})` : '';

  rowEl.classList.add('row-alvo-comprar-lp');

  const popover = document.createElement('div');
  popover.id = 'popover-acao-comprar-lp';
  popover.className = 'popover-favorito-longpress popover-acao-comprar-lp';
  popover.innerHTML = `
    ${todosJaFavoritos ? `
      <span class="badge-popover-ja-favorito" title="Todos os itens já estão nos favoritos">⭐ Já favorito</span>
    ` : `
      <button type="button" class="btn-popover-favorito-acao" title="Adicionar aos favoritos">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#F59E0B" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
          <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
        </svg>
        <span>Add favorito${naoFavoritosCount > 1 ? ` (${naoFavoritosCount})` : ''}</span>
      </button>
    `}
    <button type="button" class="btn-popover-compra-acao" title="Salvar em uma ou mais listas na nuvem">
      <span>💾 Salvar lista${sufixoQtd}</span>
    </button>
    <button type="button" class="btn-popover-favorito-fechar" title="Fechar">✕</button>
  `;

  popover.addEventListener('pointerdown', (e) => e.stopPropagation());

  const btnFav = popover.querySelector('.btn-popover-favorito-acao');
  if (btnFav) {
    btnFav.addEventListener('click', (e) => executarAddFavoritoComprarLongPress(itemId, e));
  }
  const btnSalvar = popover.querySelector('.btn-popover-compra-acao');
  if (btnSalvar) {
    btnSalvar.addEventListener('click', (e) => abrirModalSalvarItensEmLista(itemId, e));
  }
  const btnFechar = popover.querySelector('.btn-popover-favorito-fechar');
  if (btnFechar) {
    btnFechar.addEventListener('click', (e) => {
      e.stopPropagation();
      e.preventDefault();
      bloquearClickComprarAte = Date.now() + 350;
      fecharPopoverAcaoComprar();
    });
  }

  document.body.appendChild(popover);

  const rect = rowEl.getBoundingClientRect();
  const popRect = popover.getBoundingClientRect();
  const margem = 10;
  let left = rect.left + (rect.width / 2) - (popRect.width / 2);
  left = Math.max(margem, Math.min(left, window.innerWidth - popRect.width - margem));

  let top = rect.top - popRect.height - 8;
  if (top < 64) {
    top = rect.bottom + 8;
    popover.classList.add('posicao-abaixo');
  }

  popover.style.left = `${Math.round(left)}px`;
  popover.style.top = `${Math.round(top)}px`;

  requestAnimationFrame(() => popover.classList.add('visivel'));
  popoverAcaoComprarState = { el: popover, rowEl, itemId };
}

function inicializarLongPressComprar() {
  const container = document.getElementById('itens-lista-container');
  if (!container || container._longPressComprarInit) return;
  container._longPressComprarInit = true;

  const seletoresIgnorados = 'button, input, select, a, .contador-qtde-tabela, .btn-mic-preco-verde, .badge-preco-real, .btn-favorito-item, .btn-delete-item-tabela, #popover-acao-comprar-lp';

  function cancelarPressComprar() {
    if (!estadoPressComprar) return;
    if (estadoPressComprar.timerLongPress) clearTimeout(estadoPressComprar.timerLongPress);
    if (estadoPressComprar.rowEl) estadoPressComprar.rowEl.classList.remove('row-segurando-comprar');
    estadoPressComprar = null;
  }

  container.addEventListener('pointerdown', (e) => {
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    if (e.target.closest(seletoresIgnorados)) return;

    if (popoverAcaoComprarState.el) {
      fecharPopoverAcaoComprar();
      bloquearClickComprarAte = Date.now() + 450;
      return;
    }

    const rowEl = e.target.closest('.mcol-tr-item');
    if (!rowEl) return;
    const itemId = rowEl.getAttribute('data-item-id') || (rowEl.id ? rowEl.id.replace('tr-item-', '') : null);
    if (!itemId) return;

    cancelarPressComprar();

    const estado = {
      pointerId: e.pointerId,
      rowEl,
      itemId,
      startX: e.clientX,
      startY: e.clientY,
      startTime: performance.now(),
      movido: false,
      longPressDisparado: false,
      timerLongPress: null
    };

    estado.timerLongPress = setTimeout(() => {
      if (estadoPressComprar !== estado || estado.movido) return;
      estado.longPressDisparado = true;
      bloquearClickComprarAte = Date.now() + 1000;
      if (typeof navigator !== 'undefined' && typeof navigator.vibrate === 'function') {
        try { navigator.vibrate(22); } catch (err) {}
      }
      abrirPopoverAcaoComprar(rowEl, itemId);
    }, 500);

    estadoPressComprar = estado;
  });

  window.addEventListener('pointermove', (e) => {
    if (!estadoPressComprar || estadoPressComprar.pointerId !== e.pointerId) return;
    const dx = e.clientX - estadoPressComprar.startX;
    const dy = e.clientY - estadoPressComprar.startY;
    if (Math.hypot(dx, dy) > 12) {
      estadoPressComprar.movido = true;
      cancelarPressComprar();
    }
  }, { passive: true });

  window.addEventListener('pointerup', (e) => {
    if (!estadoPressComprar || estadoPressComprar.pointerId !== e.pointerId) return;
    const estado = estadoPressComprar;
    const duracao = performance.now() - estado.startTime;
    if (estado.timerLongPress) clearTimeout(estado.timerLongPress);
    if (estado.longPressDisparado || duracao > 400 || estado.movido) {
      bloquearClickComprarAte = Date.now() + 550;
    }
    estadoPressComprar = null;
  });

  window.addEventListener('pointercancel', (e) => {
    if (!estadoPressComprar || estadoPressComprar.pointerId !== e.pointerId) return;
    cancelarPressComprar();
  });

  container.addEventListener('contextmenu', (e) => {
    if (e.target.closest('.mcol-tr-item')) {
      e.preventDefault();
    }
  });

  document.addEventListener('pointerdown', (e) => {
    if (!popoverAcaoComprarState.el) return;
    if (e.target.closest('#popover-acao-comprar-lp')) return;
    if (e.target.closest('#itens-lista-container')) return;
    fecharPopoverAcaoComprar();
  }, true);

  window.addEventListener('scroll', () => {
    if (popoverAcaoComprarState.el) fecharPopoverAcaoComprar();
  }, { passive: true });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && popoverAcaoComprarState.el) fecharPopoverAcaoComprar();
  });
}

function atualizarBotaoDeletarLoteHeader() {
  const wrap = document.getElementById('wrap-modo-selecao-header');
  const check = document.getElementById('check-modo-selecao-header');
  const badgeQtd = document.getElementById('badge-qtd-selecao-header');
  const btnRedefinir = document.getElementById('btn-redefinir-lista-header');
  const btnAddCompras = document.getElementById('btn-despensa-add-compras');
  const barraComprar = document.getElementById('comprar-barra-selecao-topo');
  const txtComprarSel = document.getElementById('comprar-qtd-selecionados-txt');
  const btnLimparCompras = document.getElementById('btn-limpar-compras-selecionadas');

  const aba = (AppState && AppState.abaAtiva) || 'lista';

  if (AppState && Array.isArray(AppState.catalogo)) {
    const idsValidos = new Set(AppState.catalogo.map(p => String(p.id)));
    Array.from(itensSelecionadosExclusaoLote).forEach(id => {
      if (!idsValidos.has(String(id))) itensSelecionadosExclusaoLote.delete(id);
    });
  }
  if (AppState && Array.isArray(AppState.listaAtiva)) {
    const idsListaValidos = new Set(AppState.listaAtiva.map(i => String(i.id)));
    Array.from(itensSelecionadosComprar).forEach(id => {
      if (!idsListaValidos.has(String(id))) itensSelecionadosComprar.delete(id);
    });
  }

  // Botão ícone Redefinir: apenas em Criar Lista (despensa)
  if (btnRedefinir) {
    btnRedefinir.style.display = (aba === 'despensa') ? 'inline-flex' : 'none';
  }

  // Botão Add compras em Criar Lista: só aparece depois de marcar o 1º card, desde que o checkbox esteja marcado
  if (btnAddCompras) {
    const mostrarAddCompras = (aba === 'despensa') && modoSelecaoMultiplaDespensa && itensSelecionadosExclusaoLote.size >= 1;
    btnAddCompras.style.display = mostrarAddCompras ? 'inline-flex' : 'none';
  }

  if (aba === 'despensa') {
    // Sai do modo seleção de Comprar se estava ativo
    if (modoSelecaoMultiplaComprar) {
      modoSelecaoMultiplaComprar = false;
      itensSelecionadosComprar.clear();
      const vLista = document.getElementById('view-lista');
      if (vLista) vLista.classList.remove('modo-selecao-comprar-ativo');
    }
    if (barraComprar) barraComprar.style.display = 'none';
    if (btnLimparCompras) btnLimparCompras.style.display = 'none';

    const qtd = itensSelecionadosExclusaoLote.size;
    if (wrap) {
      wrap.style.display = 'inline-flex';
      wrap.classList.toggle('ativo', modoSelecaoMultiplaDespensa);
      wrap.classList.toggle('com-itens', qtd > 0);
      wrap.title = modoSelecaoMultiplaDespensa
        ? `${qtd} ${qtd === 1 ? 'card selecionado' : 'cards selecionados'} — clique em Add compras ou segure 0,5s para favoritar/deletar`
        : 'Ativar seleção múltipla em Criar Lista';
    }
    if (check) check.checked = !!modoSelecaoMultiplaDespensa;
    if (badgeQtd) {
      badgeQtd.textContent = String(qtd);
      badgeQtd.style.display = qtd > 0 ? 'inline-flex' : 'none';
    }
  } else if (aba === 'lista') {
    // Sai do modo seleção de Criar Lista se estava ativo
    if (modoSelecaoMultiplaDespensa) {
      modoSelecaoMultiplaDespensa = false;
      itensSelecionadosExclusaoLote.clear();
      const vDespensa = document.getElementById('view-despensa');
      if (vDespensa) vDespensa.classList.remove('modo-selecao-multipla-ativo');
    }

    const qtd = itensSelecionadosComprar.size;
    if (wrap) {
      wrap.style.display = 'inline-flex';
      wrap.classList.toggle('ativo', modoSelecaoMultiplaComprar);
      wrap.classList.toggle('com-itens', qtd > 0);
      wrap.title = modoSelecaoMultiplaComprar
        ? `${qtd} ${qtd === 1 ? 'card selecionado' : 'cards selecionados'} em Comprar`
        : 'Ativar seleção múltipla em Comprar';
    }
    if (check) check.checked = !!modoSelecaoMultiplaComprar;
    if (badgeQtd) {
      badgeQtd.textContent = String(qtd);
      badgeQtd.style.display = qtd > 0 ? 'inline-flex' : 'none';
    }

    // Barra de seleção em Comprar: botão Limpar compras só aparece a partir do 2º card selecionado
    if (barraComprar) {
      barraComprar.style.display = (modoSelecaoMultiplaComprar && qtd >= 2) ? 'flex' : 'none';
    }
    if (txtComprarSel) {
      txtComprarSel.textContent = `☑️ ${qtd} ${qtd === 1 ? 'item selecionado' : 'itens selecionados'}`;
    }
    if (btnLimparCompras) {
      btnLimparCompras.style.display = (modoSelecaoMultiplaComprar && qtd >= 2) ? 'inline-flex' : 'none';
    }
  } else {
    if (wrap) {
      wrap.style.display = 'none';
      wrap.classList.remove('ativo', 'com-itens');
    }
    if (barraComprar) barraComprar.style.display = 'none';
    if (btnLimparCompras) btnLimparCompras.style.display = 'none';
    if (modoSelecaoMultiplaDespensa) {
      modoSelecaoMultiplaDespensa = false;
      itensSelecionadosExclusaoLote.clear();
      const vDespensa = document.getElementById('view-despensa');
      if (vDespensa) vDespensa.classList.remove('modo-selecao-multipla-ativo');
    }
    if (modoSelecaoMultiplaComprar) {
      modoSelecaoMultiplaComprar = false;
      itensSelecionadosComprar.clear();
      const vLista = document.getElementById('view-lista');
      if (vLista) vLista.classList.remove('modo-selecao-comprar-ativo');
    }
    if (check) check.checked = false;
    if (badgeQtd) badgeQtd.style.display = 'none';
  }
}

function excluirItensSelecionadosLoteDespensa() {
  if (!ehUsuarioAdmin()) {
    mostrarNotificacaoToast('🔒 Apenas o administrador (Irandy) pode excluir produtos do catálogo.');
    return;
  }

  const idsParaExcluir = Array.from(itensSelecionadosExclusaoLote);
  if (idsParaExcluir.length === 0) {
    alert('☑️ Marque a caixinha (antes do lápis verde) nos produtos que deseja deletar!');
    return;
  }

  const setIds = new Set(idsParaExcluir.map(String));
  const itensBackup = [];
  const nomesDesistidos = [];

  if (!AppState.itensExcluidos) AppState.itensExcluidos = [];

  AppState.catalogo.forEach((prod, idx) => {
    if (setIds.has(String(prod.id))) {
      const nomeNorm = (prod.nome || '').toLowerCase().trim();
      if (nomeNorm && !AppState.itensExcluidos.includes(nomeNorm)) {
        AppState.itensExcluidos.push(nomeNorm);
      }
      const itemNaLista = AppState.listaAtiva.find(p => String(p.id) === String(prod.id) || String(p.catalogoId) === String(prod.id));
      if (prod.selecionado || itemNaLista) {
        nomesDesistidos.push(prod.nome);
      }
      itensBackup.push({
        produto: { ...prod },
        index: idx,
        estavaNaLista: !!itemNaLista,
        itemLista: itemNaLista ? { ...itemNaLista } : null
      });
    }
  });

  if (itensBackup.length === 0) {
    itensSelecionadosExclusaoLote.clear();
    atualizarBotaoDeletarLoteHeader();
    return;
  }

  if (nomesDesistidos.length > 0) {
    registrarEventoSincronizacao('desistiu', nomesDesistidos);
  }

  AppState.catalogo = AppState.catalogo.filter(p => !setIds.has(String(p.id)));
  AppState.listaAtiva = AppState.listaAtiva.filter(p => !setIds.has(String(p.id)) && !setIds.has(String(p.catalogoId)));
  itensSelecionadosExclusaoLote.clear();
  modoSelecaoMultiplaDespensa = false;
  const vDespensaPosDel = document.getElementById('view-despensa');
  if (vDespensaPosDel) vDespensaPosDel.classList.remove('modo-selecao-multipla-ativo');

  salvarEstado(true);
  renderizarDespensa();
  renderizarListaCompras();
  atualizarCardResumo();
  atualizarBadgeItensExcluidosHeader();
  atualizarBotaoDeletarLoteHeader();

  const labelUndo = itensBackup.length === 1
    ? (itensBackup[0].produto.nome || '1 produto')
    : `${itensBackup.length} produtos`;

  exibirToastDesfazer(labelUndo, 'catalogo_lote', {
    itens: itensBackup
  });
}

function excluirItemDespensaDireto(produtoId, dispararUndo = true) {
  if (!ehUsuarioAdmin()) {
    mostrarNotificacaoToast('🔒 Apenas o administrador (Irandy) pode excluir produtos do catálogo.');
    return;
  }
  const index = AppState.catalogo.findIndex(p => String(p.id) === String(produtoId));
  const prod = index >= 0 ? AppState.catalogo[index] : null;
  if (!prod) return;

  const nomeItem = prod.nome || 'Item';
  const nomeNorm = nomeItem.toLowerCase().trim();
  const itemNaLista = AppState.listaAtiva.find(p => String(p.id) === String(produtoId) || String(p.catalogoId) === String(produtoId));

  if (prod.selecionado || itemNaLista) {
    registrarEventoSincronizacao('desistiu', [nomeItem]);
  }

  if (!AppState.itensExcluidos) AppState.itensExcluidos = [];
  if (!AppState.itensExcluidos.includes(nomeNorm)) {
    AppState.itensExcluidos.push(nomeNorm);
  }
  itensSelecionadosExclusaoLote.delete(String(produtoId));
  AppState.catalogo = AppState.catalogo.filter(p => String(p.id) !== String(produtoId));
  AppState.listaAtiva = AppState.listaAtiva.filter(p => String(p.id) !== String(produtoId) && String(p.catalogoId) !== String(produtoId));
  salvarEstado(true);
  renderizarDespensa();
  renderizarListaCompras();
  atualizarCardResumo();
  atualizarBadgeItensExcluidosHeader();
  atualizarBotaoDeletarLoteHeader();

  if (dispararUndo) {
    exibirToastDesfazer(nomeItem, 'catalogo', {
      produto: { ...prod },
      index: index,
      estavaNaLista: !!itemNaLista,
      itemLista: itemNaLista ? { ...itemNaLista } : null
    });
  }
}

// Lixeira / Itens Ocultos do Catálogo (Exclusivo Admin Irandy)
function atualizarBadgeItensExcluidosHeader() {
  const btnMenu = document.getElementById('btn-menu-lixeira-catalogo');
  const badge = document.getElementById('badge-qtd-excluidos-catalogo');
  const qtd = Array.isArray(AppState.itensExcluidos) ? AppState.itensExcluidos.length : 0;
  if (btnMenu) {
    btnMenu.style.display = ehUsuarioAdmin() ? 'flex' : 'none';
  }
  if (badge) {
    badge.textContent = `${qtd} ${qtd === 1 ? 'item' : 'itens'}`;
  }
}

function abrirModalItensExcluidosCatalogo() {
  if (!ehUsuarioAdmin()) {
    mostrarNotificacaoToast('🔒 Apenas o administrador (Irandy) pode gerenciar itens ocultos.');
    return;
  }
  const modal = document.getElementById('modal-lixeira-catalogo');
  if (!modal) return;
  renderizarListaItensExcluidosModal();
  modal.style.display = 'flex';
}

function renderizarListaItensExcluidosModal() {
  const container = document.getElementById('lista-itens-excluidos-container');
  const btnRestaurarTodos = document.getElementById('btn-restaurar-todos-catalogo');
  if (!container) return;

  const lista = Array.isArray(AppState.itensExcluidos) ? [...AppState.itensExcluidos] : [];
  if (btnRestaurarTodos) {
    btnRestaurarTodos.style.display = lista.length > 0 ? 'inline-flex' : 'none';
  }

  if (lista.length === 0) {
    container.innerHTML = `
      <div style="text-align: center; padding: 20px 12px; color: var(--text-muted); font-size: 0.84rem;">
        ✨ Nenhum produto oculto/excluído no momento.
      </div>
    `;
    return;
  }

  container.innerHTML = lista.map((nomeNorm, idx) => {
    const itemPadrao = CATALOGO_PADRAO_EXPANDIDO.find(p => p.nome.toLowerCase().trim() === String(nomeNorm).toLowerCase().trim());
    const nomeExibir = itemPadrao ? itemPadrao.nome : capitalizar(String(nomeNorm));
    const catExibir = itemPadrao ? itemPadrao.categoria : 'Catálogo';
    return `
      <div class="item-lixeira-row">
        <div class="item-lixeira-info">
          <strong class="item-lixeira-nome">${escapeHtml(nomeExibir)}</strong>
          <span class="item-lixeira-cat">${escapeHtml(catExibir)}</span>
        </div>
        <button type="button" class="btn-restaurar-item-lixeira" onclick="restaurarItemExcluidoCatalogo(${idx})">
          ↩️ Restaurar
        </button>
      </div>
    `;
  }).join('');
}

function restaurarItemExcluidoCatalogo(indice) {
  if (!ehUsuarioAdmin() || !Array.isArray(AppState.itensExcluidos)) return;
  const nomeNorm = AppState.itensExcluidos[indice];
  if (!nomeNorm) return;

  AppState.itensExcluidos.splice(indice, 1);

  const normLimpo = String(nomeNorm).toLowerCase().trim();
  const jaExiste = AppState.catalogo.some(p => (p.nome || '').toLowerCase().trim() === normLimpo);
  if (!jaExiste) {
    const padrao = CATALOGO_PADRAO_EXPANDIDO.find(p => p.nome.toLowerCase().trim() === normLimpo);
    if (padrao) {
      AppState.catalogo.push({ ...padrao, selecionado: false, comprado: false, precoRegistradoMercado: 0, preco: 0 });
    } else {
      const nomeCap = capitalizar(normLimpo);
      AppState.catalogo.push({
        id: 'c_rest_' + Date.now(),
        nome: nomeCap,
        categoria: deduzirCategoria(nomeCap),
        icone: detectarChaveIcone(nomeCap),
        precoMedioDF: 10,
        preco: 0,
        ultimoPreco: 10,
        selecionado: false,
        comprado: false,
        precoRegistradoMercado: 0,
        qtde: 1
      });
    }
  }

  salvarEstado(true);
  renderizarDespensa();
  renderizarListaItensExcluidosModal();
  atualizarBadgeItensExcluidosHeader();
}

function restaurarTodosItensExcluidosCatalogo() {
  if (!ehUsuarioAdmin() || !Array.isArray(AppState.itensExcluidos) || AppState.itensExcluidos.length === 0) return;
  const copia = [...AppState.itensExcluidos];
  AppState.itensExcluidos = [];

  copia.forEach((nomeNorm, i) => {
    const normLimpo = String(nomeNorm).toLowerCase().trim();
    const jaExiste = AppState.catalogo.some(p => (p.nome || '').toLowerCase().trim() === normLimpo);
    if (!jaExiste) {
      const padrao = CATALOGO_PADRAO_EXPANDIDO.find(p => p.nome.toLowerCase().trim() === normLimpo);
      if (padrao) {
        AppState.catalogo.push({ ...padrao, selecionado: false, comprado: false, precoRegistradoMercado: 0, preco: 0 });
      } else {
        const nomeCap = capitalizar(normLimpo);
        AppState.catalogo.push({
          id: 'c_rest_' + Date.now() + '_' + i,
          nome: nomeCap,
          categoria: deduzirCategoria(nomeCap),
          icone: detectarChaveIcone(nomeCap),
          precoMedioDF: 10,
          preco: 0,
          ultimoPreco: 10,
          selecionado: false,
          comprado: false,
          precoRegistradoMercado: 0,
          qtde: 1
        });
      }
    }
  });

  salvarEstado(true);
  renderizarDespensa();
  renderizarListaItensExcluidosModal();
  atualizarBadgeItensExcluidosHeader();
  fecharModal('modal-lixeira-catalogo');
}

// Adicionar Item Manualmente pela barra de entrada unificada no topo
function adicionarItemRapido() {
  const input = document.getElementById('input-novo-item');
  if (!input) return;
  const texto = input.value.trim();
  resetarEstadoDigitacaoBusca();
  if (!texto) {
    input.focus();
    return;
  }

  const nomeLimpo = capitalizar(texto);
  const chaveIcone = detectarChaveIcone(nomeLimpo);
  const categoria = deduzirCategoria(nomeLimpo);
  const ref = AppState.mercadoReferencia && AppState.mercadoReferencia !== 'todos' ? AppState.mercadoReferencia : 'carrefour';
  const precoEstimado = obterPrecoEstimadoMercado({ nome: nomeLimpo, icone: chaveIcone, preco: 0 }, ref);

  if (AppState.abaAtiva === 'despensa') {
    // Cadastra na Despensa e seleciona para a Lista Ativa em tempo real
    let prodExistente = AppState.catalogo.find(p => p.nome.toLowerCase().trim() === nomeLimpo.toLowerCase().trim());
    if (prodExistente) {
      prodExistente.selecionado = true;
      prodExistente.comprado = false;
      prodExistente.precoRegistradoMercado = 0;
      prodExistente.adicionadoPor = AppState.usuarioAtivo || 'Irandy';
      prodExistente.adicionadoEm = Date.now();
      prodExistente.novoPedidoCasa = true;
      registrarTimestampModificacaoItem(prodExistente.id);
    } else {
      const novoItem = {
        id: 'c_custom_' + Date.now(),
        nome: nomeLimpo,
        categoria: categoria,
        icone: chaveIcone,
        precoMedioDF: precoEstimado,
        preco: precoEstimado,
        ultimoPreco: precoEstimado,
        dataUltimoPreco: new Date().toISOString().slice(0, 10),
        selecionado: true,
        comprado: false,
        precoRegistradoMercado: 0,
        qtde: 1,
        adicionadoPor: AppState.usuarioAtivo || 'Irandy',
        adicionadoEm: Date.now(),
        novoPedidoCasa: true
      };
      AppState.catalogo.unshift(novoItem);
      registrarTimestampModificacaoItem(novoItem.id);
    }

    sincronizarListaAtivaComCatalogo();

    registrarEventoSincronizacao('adicionado', [nomeLimpo]);

    termoBuscaDespensa = '';
    termoBuscaTopo = '';
    input.value = '';
    verificarExibicaoBotaoAdicionar('');
    salvarEstado(true);
    renderizarDespensa();
    renderizarListaCompras();
    atualizarCardResumo();
  } else {
    termoBuscaLista = '';
    termoBuscaTopo = '';
    adicionarProdutoPorTexto(texto);
    input.value = '';
    verificarExibicaoBotaoAdicionar('');
    renderizarListaCompras();
    renderizarDespensa();
  }
}

// Abertura e Gerenciamento do Modal de Subir Lista
function abrirModalSubirLista() {
  const modal = document.getElementById('modal-subir-lista');
  if (modal) {
    modal.style.display = 'flex';
    const txt = document.getElementById('texto-lista-importar');
    if (txt) {
      txt.focus();
    }
  }
}

function alternarParaConstruirLista() {
  // Leva o usuário para a aba de Despensa para marcar os itens que faltam
  const btnDespensa = document.querySelector('.nav-item[data-aba="despensa"]');
  if (btnDespensa) {
    btnDespensa.click();
  }
}

// Ler arquivo de upload (.txt ou .csv)
function lerArquivoUpload(input) {
  if (!input.files || input.files.length === 0) return;
  const file = input.files[0];
  const reader = new FileReader();
  reader.onload = function(e) {
    const conteudo = e.target.result;
    const txtArea = document.getElementById('texto-lista-importar');
    if (txtArea) {
      txtArea.value = conteudo;
    }
  };
  reader.readAsText(file);
}

// Processar a Lista Subida (Texto ou Planilha)
function processarUploadLista(substituir = false) {
  const txtArea = document.getElementById('texto-lista-importar');
  if (!txtArea) return;
  const texto = txtArea.value.trim();
  if (!texto) {
    alert("Por favor, digite ou cole alguns itens antes de importar!");
    return;
  }

  const cotarAuto = document.getElementById('check-autocotacao-import') ? document.getElementById('check-autocotacao-import').checked : true;

  if (substituir) {
    AppState.catalogo.forEach(c => c.selecionado = false);
    AppState.listaAtiva = [];
  }

  // Quebra por linhas ou quebras de linha
  const linhas = texto.split(/\r?\n/);
  let totalAdicionados = 0;

  linhas.forEach(linha => {
    let l = linha.trim();
    if (!l) return;

    // Remove marcadores de lista como "-", "*", "1.", "1)"
    l = l.replace(/^[-*•\d+.)]\s*/, '').trim();
    if (!l) return;

    // Se for formato CSV simples (ex: "Arroz 5kg, 2, 26.50")
    let partes = l.split(',');
    let textoItem = l;
    let precoEspecifico = null;
    let qtdeEspecifica = null;

    if (partes.length >= 2 && !isNaN(parseFloat(partes[1]))) {
      textoItem = partes[0].trim();
      qtdeEspecifica = parseInt(partes[1], 10);
      if (partes.length >= 3 && !isNaN(parseFloat(partes[2]))) {
        precoEspecifico = parseFloat(partes[2]);
      }
    }

    // Criar o item com inteligência de dedução
    let qtde = qtdeEspecifica || 1;
    let nome = textoItem;

    // Detecta padrão "2x Arroz" ou "3 Leites"
    const match = textoItem.match(/^(\d+)(x|\s+)(.+)/i);
    if (match && !qtdeEspecifica) {
      qtde = parseInt(match[1], 10);
      nome = match[3].trim();
    }

    const iconeDetectado = detectarChaveIcone(nome);
    const marcaDetectada = detectarMarca(nome);
    let categoria = deduzirCategoria(nome);
    let preco = precoEspecifico || 0;

    // Se deve pesquisar e aplicar preços estimados de Brasília (DF)
    if (cotarAuto && preco === 0) {
      const ref = AppState.mercadoReferencia && AppState.mercadoReferencia !== 'todos' ? AppState.mercadoReferencia : 'nenhum';
      preco = obterPrecoEstimadoMercado({ nome, icone: iconeDetectado, marca: marcaDetectada, preco: 0 }, ref);
    }

    // Sincroniza com o catálogo marcando como selecionado
    const doCat = AppState.catalogo.find(c => c.nome.toLowerCase().trim() === nome.toLowerCase().trim());
    if (doCat) {
      doCat.selecionado = true;
      doCat.comprado = false;
      doCat.precoRegistradoMercado = 0;
      doCat.qtde = qtde;
      doCat.adicionadoPor = AppState.usuarioAtivo || 'Irandy';
      doCat.adicionadoEm = Date.now();
      doCat.novoPedidoCasa = (AppState.abaAtiva === 'despensa');
      if (marcaDetectada) doCat.marca = marcaDetectada;
      if (preco > 0) doCat.preco = preco;
      registrarTimestampModificacaoItem(doCat.id);
    } else {
      const novoProdCat = {
        id: 'c_' + Date.now() + '_' + Math.floor(Math.random() * 10000),
        nome: capitalizar(nome),
        marca: marcaDetectada,
        categoria: categoria,
        icone: iconeDetectado,
        precoMedioDF: preco,
        preco: preco,
        ultimoPreco: preco,
        dataUltimoPreco: new Date().toISOString().slice(0, 10),
        selecionado: true,
        comprado: false,
        precoRegistradoMercado: 0,
        qtde: qtde,
        adicionadoPor: AppState.usuarioAtivo || 'Irandy',
        adicionadoEm: Date.now(),
        novoPedidoCasa: (AppState.abaAtiva === 'despensa')
      };
      AppState.catalogo.push(novoProdCat);
      registrarTimestampModificacaoItem(novoProdCat.id);
    }

    totalAdicionados++;
  });

  sincronizarListaAtivaComCatalogo();

  if (totalAdicionados > 0) {
    AppState.ultimoEvento = {
      autor: AppState.usuarioAtivo || 'Irandy',
      icone: AppState.usuarioIcone || (AppState.usuarioAtivo === 'Sioneide' ? '👩' : '👨'),
      itens: [`${totalAdicionados} itens importados`],
      timestamp: Date.now()
    };
  }

  salvarEstado(true);
  fecharModal('modal-subir-lista');
  txtArea.value = '';
  renderizarTudo();
}

// Atualiza o visual do botão Cotado / COTAR com check à esquerda
function atualizarVisualBotaoCotar() {
  const btn = document.getElementById('btn-cotar-header');
  if (!btn) return;

  if (AppState.cotacaoAtiva) {
    btn.innerHTML = '<span style="font-weight: 900; margin-right: 4px;">✓</span> Cotado';
    btn.className = 'btn-acao-mini btn-cotado-ativo';
    btn.title = "Lista cotada! Clique para desmarcar e ocultar preços e atacadistas";
  } else {
    btn.innerHTML = 'COTAR';
    btn.className = 'btn-acao-mini btn-cotado-inativo';
    btn.title = "Clique para cotar preços na rede do DF";
  }
}

// Cotação Dinâmica com Toggle (Marcou: ✓ Cotado / Desmarcou: COTAR)
function alternarCotacaoEstado() {
  if (AppState.cotacaoAtiva) {
    // DESMARCOU: Some com preços geral e atacadistas na frente dos produtos, botão vira COTAR
    AppState.cotacaoAtiva = false;
  } else {
    // MARCOU: Realiza cotação, exibe menores preços e atacadistas, botão vira ✓ Cotado
    AppState.cotacaoAtiva = true;
    if (AppState.abaAtiva !== 'lista') {
      const btnLista = document.querySelector('.nav-item[data-aba="lista"]');
      if (btnLista) btnLista.click();
    }
    const modo = AppState.modoCotacao || 'mais_baratos';
    aplicarModoCotacao(modo);
  }

  salvarEstado(false);
  atualizarVisualBotaoCotar();
  renderizarListaCompras();
  atualizarCardResumo();
}

function cotarPrecosDinamico() {
  alternarCotacaoEstado();
}

// Controle do Modo no Mercado (foco no carrinho e no corredor)
let itemReguaAbertaId = null;
function alternarReguaMercadosItem(itemId) {
  itemReguaAbertaId = (itemReguaAbertaId === itemId) ? null : itemId;
  renderizarListaCompras();
}

function alternarModoNoMercado() {
  localStorage.setItem('usuario_interagiu_modo_mercado', 'true');
  AppState.modoNoMercado = !AppState.modoNoMercado;
  atualizarUIModoNoMercado();
  salvarEstado(true);
  renderizarListaCompras();
  atualizarCardResumo();
}

function atualizarUIModoNoMercado() {
  const btn = document.getElementById('btn-toggle-modo-mercado');
  const btnSubMercados = document.getElementById('btn-sidebar-comprar-mercados');
  const rotuloTotal = document.getElementById('total-rotulo-texto');
  if (AppState.modoNoMercado) {
    document.body.classList.add('modo-mercado-ativo');
    if (btn) {
      btn.classList.add('modo-mercado-on');
      btn.innerHTML = '<span class="ico-modo">🏢</span> <span class="txt-modo">Exibir Mercados</span>';
      btn.title = 'Mostrar colunas de supermercados e cotações';
    }
    if (btnSubMercados) {
      btnSubMercados.innerHTML = '<span class="ico-sub">🏢</span> <span class="txt-sub">Exibir Mercados</span>';
      btnSubMercados.title = 'Mostrar colunas de supermercados e cotações';
    }
    if (rotuloTotal) rotuloTotal.textContent = 'NO CARRINHO';
  } else {
    document.body.classList.remove('modo-mercado-ativo');
    if (btn) {
      btn.classList.remove('modo-mercado-on');
      btn.innerHTML = '<span class="ico-modo">👁️</span> <span class="txt-modo">Ocultar Mercados</span>';
      btn.title = 'Ocultar colunas de mercados para facilitar a compra';
    }
    if (btnSubMercados) {
      btnSubMercados.innerHTML = '<span class="ico-sub">👁️</span> <span class="txt-sub">Ocultar Mercados</span>';
      btnSubMercados.title = 'Ocultar colunas de mercados para facilitar a compra';
    }
    if (rotuloTotal) rotuloTotal.textContent = 'TOTAL ESTIMADO';
  }
}

// Regras de simplificação e nomes reduzidos diretos para o Modo Resumido
const REGRAS_NOMES_RESUMIDOS = [
  // Adoçantes
  { padrao: /^ado[cç]ante\s+stevia/i, res: 'Adoçante Stevia' },
  { padrao: /^ado[cç]ante\s+(?:l[ií]quido\s+)?sucralose/i, res: 'Adoçante Sucralose' },
  { padrao: /^ado[cç]ante\s+(?:em\s+p[oó]\s+)?xilitol/i, res: 'Adoçante Xilitol' },
  { padrao: /^ado[cç]ante\s+(?:l[ií]quido\s+)?sacarina/i, res: 'Adoçante Sacarina' },
  { padrao: /^ado[cç]ante\s+(?:l[ií]quido\s+)?eritritol/i, res: 'Adoçante Eritritol' },
  { padrao: /^ado[cç]ante\s+l[ií]quido/i, res: 'Adoçante Líquido' },
  { padrao: /^ado[cç]ante/i, res: 'Adoçante' },

  // Temperos e Básicos
  { padrao: /^a[cç]afr[aã]o(?:\s+da\s+terra)?/i, res: 'Açafrão da Terra' },
  { padrao: /^alho\s+frito/i, res: 'Alho Frito' },
  { padrao: /^alho\s+triturado/i, res: 'Alho Triturado' },
  { padrao: /^alho\s+granulado/i, res: 'Alho Granulado' },
  { padrao: /^alho\s+por[oó]/i, res: 'Alho-Poró' },
  { padrao: /^alho\s+roxo/i, res: 'Alho' },
  { padrao: /^amido\s+de\s+milho/i, res: 'Amido de Milho' },
  { padrao: /^arroz\s+7\s+gr[aã]os/i, res: 'Arroz 7 Grãos' },
  { padrao: /^arroz\s+arb[oó]reo/i, res: 'Arroz Arbóreo' },
  { padrao: /^arroz\s+jasmin/i, res: 'Arroz Jasmin' },
  { padrao: /^arroz\s+basmati/i, res: 'Arroz Basmati' },
  { padrao: /^arroz\s+negro/i, res: 'Arroz Negro' },
  { padrao: /^arroz\s+vermelho/i, res: 'Arroz Vermelho' },
  { padrao: /^arroz\s+(?:branco|agulhinha|tipo\s*1)/i, res: 'Arroz Branco' },
  { padrao: /^arroz\s+parboilizado/i, res: 'Arroz Parboilizado' },
  { padrao: /^arroz\s+integral/i, res: 'Arroz Integral' },
  { padrao: /^a[cç][uú]car\s+refinado/i, res: 'Açúcar Refinado' },
  { padrao: /^a[cç][uú]car\s+cristal/i, res: 'Açúcar Cristal' },
  { padrao: /^a[cç][uú]car\s+demerara/i, res: 'Açúcar Demerara' },
  { padrao: /^a[cç][uú]car\s+mascavo/i, res: 'Açúcar Mascavo' },
  { padrao: /^a[cç][uú]car\s+de\s+coco/i, res: 'Açúcar de Coco' },
  { padrao: /^a[cç][uú]car\s+confeiteiro/i, res: 'Açúcar Confeiteiro' },
  { padrao: /^a[cç][uú]car\s+light/i, res: 'Açúcar Light' },
  { padrao: /^a[cç][uú]car\s+org[aâ]nico/i, res: 'Açúcar Orgânico' },
  { padrao: /^achocolatado/i, res: 'Achocolatado' },
  { padrao: /^cacau\s+em\s+p[oó]/i, res: 'Cacau em Pó' },
  { padrao: /^chocolate\s+em\s+p[oó]/i, res: 'Chocolate em Pó' },
  { padrao: /^óleo\s+(?:de\s+)?soja/i, res: 'Óleo' },
  { padrao: /^óleo\s+(?:de\s+)?girassol/i, res: 'Óleo Girassol' },
  { padrao: /^óleo\s+(?:de\s+)?milho/i, res: 'Óleo de Milho' },
  { padrao: /^óleo\s+(?:de\s+)?canola/i, res: 'Óleo de Canola' },
  { padrao: /^óleo\s+(?:de\s+)?coco/i, res: 'Óleo de Coco' },
  { padrao: /^azeite\s+(?:de\s+oliva)?/i, res: 'Azeite' },
  { padrao: /^azeite\s+dend[eê]/i, res: 'Azeite de Dendê' },
  { padrao: /^vinagre\s+(?:de\s+)?ma[cç][aã]/i, res: 'Vinagre de Maçã' },
  { padrao: /^vinagre\s+(?:de\s+)?[aá]lcool/i, res: 'Vinagre de Álcool' },
  { padrao: /^vinagre\s+(?:de\s+)?vinho/i, res: 'Vinagre de Vinho' },
  { padrao: /^vinagre\s+bals[aâ]mico/i, res: 'Aceto Balsâmico' },
  { padrao: /^alface\s+(americana|crespa|lisa|roxa|hidrop[oô]nica)/i, res: 'Alface' },
  { padrao: /^feij[aã]o\s+carioca/i, res: 'Feijão Carioca' },
  { padrao: /^feij[aã]o\s+preto/i, res: 'Feijão Preto' },
  { padrao: /^feij[aã]o\s+fradinho/i, res: 'Feijão Fradinho' },
  { padrao: /^feij[aã]o\s+branco/i, res: 'Feijão Branco' },
  { padrao: /^feij[aã]o\s+vermelho/i, res: 'Feijão Vermelho' },
  { padrao: /^macarr[aã]o\s+(?:espaguete|com\s+ovos)/i, res: 'Macarrão' },
  { padrao: /^macarr[aã]o\s+parafuso/i, res: 'Macarrão Parafuso' },
  { padrao: /^macarr[aã]o\s+pena/i, res: 'Macarrão Pena' },
  { padrao: /^macarr[aã]o\s+instant[aâ]neo/i, res: 'Miojo' },
  { padrao: /^sal\s+grosso/i, res: 'Sal Grosso' },
  { padrao: /^sal\s+(?:refinado|iodado)?/i, res: 'Sal' },
  { padrao: /^sal\s+rosa/i, res: 'Sal Rosa' },
  { padrao: /^farinha\s+de\s+trigo/i, res: 'Farinha de Trigo' },
  { padrao: /^farinha\s+de\s+mandioca/i, res: 'Farinha de Mandioca' },
  { padrao: /^farinha\s+de\s+aveia/i, res: 'Farinha de Aveia' },
  { padrao: /^farinha\s+de\s+linha[cç]a/i, res: 'Farinha Linhaça' },
  { padrao: /^farinha\s+de\s+milho/i, res: 'Farinha de Milho' },
  { padrao: /^farinha\s+de\s+arroz/i, res: 'Farinha de Arroz' },
  { padrao: /^farinha\s+panko/i, res: 'Farinha Panko' },
  { padrao: /^farinha\s+de\s+rosca/i, res: 'Farinha de Rosca' },
  { padrao: /^fub[aá]/i, res: 'Fubá' },
  { padrao: /^floc[aã]o\s+de\s+milho/i, res: 'Flocão de Milho' },
  { padrao: /^aveia\s+em\s+flocos/i, res: 'Aveia em Flocos' },
  { padrao: /^farelo\s+de\s+aveia/i, res: 'Farelo de Aveia' },
  { padrao: /^milho\s+(?:para\s+)?pipoca/i, res: 'Pipoca' },
  { padrao: /^leite\s+integral/i, res: 'Leite Integral' },
  { padrao: /^leite\s+desnatado/i, res: 'Leite Desnatado' },
  { padrao: /^leite\s+semidesnatado/i, res: 'Leite Semidesnatado' },
  { padrao: /^leite\s+zero\s+lactose/i, res: 'Leite Zero Lactose' },
  { padrao: /^leite\s+em\s+p[oó]/i, res: 'Leite em Pó' },
  { padrao: /^leite\s+condensado/i, res: 'Leite Condensado' },
  { padrao: /^creme\s+de\s+leite/i, res: 'Creme de Leite' },
  { padrao: /^leite\s+de\s+coco/i, res: 'Leite de Coco' },
  { padrao: /^coco\s+ralado/i, res: 'Coco Ralado' },
  { padrao: /^caf[eé]\s+(?:mo[ií]do|torrado|tradicional|extraforte)/i, res: 'Café' },
  { padrao: /^caf[eé]\s+sol[uú]vel/i, res: 'Café Solúvel' },
  { padrao: /^caf[eé]\s+em\s+c[aá]psula/i, res: 'Cápsulas Café' },
  { padrao: /^caf[eé]\s+em\s+gr[aã]os/i, res: 'Café em Grãos' },
  { padrao: /^extrato\s+de\s+tomate/i, res: 'Extrato de Tomate' },
  { padrao: /^molho\s+de\s+tomate/i, res: 'Molho de Tomate' },
  { padrao: /^passata\s+de\s+tomate/i, res: 'Passata de Tomate' },
  { padrao: /^tomate\s+italiano/i, res: 'Tomate Italiano' },
  { padrao: /^tomate\s+salada/i, res: 'Tomate' },
  { padrao: /^tomate\s+cereja/i, res: 'Tomate Cereja' },
  { padrao: /^tomate\s+sweet\s+grape/i, res: 'Sweet Grape' },
  { padrao: /^cebola\s+branca/i, res: 'Cebola Branca' },
  { padrao: /^cebola\s+roxa/i, res: 'Cebola Roxa' },
  { padrao: /^banana\s+prata/i, res: 'Banana Prata' },
  { padrao: /^banana\s+nanica/i, res: 'Banana Nanica' },
  { padrao: /^banana\s+da\s+terra/i, res: 'Banana da Terra' },
  { padrao: /^banana\s+ma[cç][aã]/i, res: 'Banana Maçã' },
  { padrao: /^ma[cç][aã]\s+(?:nacional\s+)?gala/i, res: 'Maçã Gala' },
  { padrao: /^ma[cç][aã]\s+(?:verde\s*\/\s*)?fuji/i, res: 'Maçã Fuji' },
  { padrao: /^ma[cç][aã]\s+verde/i, res: 'Maçã Verde' },
  { padrao: /^batata\s+inglesa/i, res: 'Batata Inglesa' },
  { padrao: /^batata\s+doce/i, res: 'Batata Doce' },
  { padrao: /^batata\s+baroa/i, res: 'Batata Baroa' },
  { padrao: /^batata\s+palha/i, res: 'Batata Palha' },
  { padrao: /^maionese/i, res: 'Maionese' },
  { padrao: /^ketchup/i, res: 'Ketchup' },
  { padrao: /^mostarda\s+(?:francesa\s+tipo\s+)?dijon/i, res: 'Mostarda Dijon' },
  { padrao: /^mostarda/i, res: 'Mostarda' },
  { padrao: /^molho\s+(?:de\s+soja\s+)?shoyu/i, res: 'Molho Shoyu' },
  { padrao: /^molho\s+barbecue/i, res: 'Molho Barbecue' },
  { padrao: /^molho\s+ingl[eê]s/i, res: 'Molho Inglês' },
  { padrao: /^molho\s+de\s+pimenta/i, res: 'Molho de Pimenta' },
  { padrao: /^fermento\s+em\s+p[oó]/i, res: 'Fermento em Pó' },
  { padrao: /^fermento\s+biol[oó]gico/i, res: 'Fermento Biológico' },
  { padrao: /^bicarbonato(?:\s+de\s+s[oó]dio)?/i, res: 'Bicarbonato' },
  { padrao: /^pimenta\s+do\s+reino/i, res: 'Pimenta do Reino' },
  { padrao: /^p[aá]prica\s+doce/i, res: 'Páprica Doce' },
  { padrao: /^p[aá]prica\s+defumada/i, res: 'Páprica Defumada' },
  { padrao: /^p[aá]prica\s+picante/i, res: 'Páprica Picante' },
  { padrao: /^or[eé]gano/i, res: 'Orégano' },
  { padrao: /^canela\s+em\s+p[oó]/i, res: 'Canela em Pó' },
  { padrao: /^canela\s+em\s+pau/i, res: 'Canela em Pau' },
  { padrao: /^cravo\s+da\s+[ií]ndia/i, res: 'Cravo da Índia' },
  { padrao: /^noz\s+moscada/i, res: 'Noz Moscada' },
  { padrao: /^erva\s+doce/i, res: 'Erva Doce' },
  { padrao: /^chimichurri/i, res: 'Chimichurri' },
  { padrao: /^cominho/i, res: 'Cominho' }
];

function obterNomeResumido(nome) {
  if (!nome || typeof nome !== 'string') return '';
  const limpoTrim = nome.trim();

  // 1. Verifica regras pré-definidas de alta precisão
  for (const r of REGRAS_NOMES_RESUMIDOS) {
    if (r.padrao.test(limpoTrim)) return r.res;
  }

  // 2. Limpeza profunda e abrupta
  let limpo = limpoTrim;

  // Remove parênteses e colchetes com seus conteúdos (ex: (kg), (60ml), [100g], (Pote 500g))
  limpo = limpo.replace(/\s*\([^)]*\)/g, '').replace(/\s*\[[^\]]*\]/g, '').trim();

  // Remove percentuais e claims comuns (ex: 100% natural, 100%, 70% cacau)
  limpo = limpo.replace(/\b\d+%\s*(?:natural|puro|pura|integral|de\s+fruta|cacau)?/gi, '');

  // Remove marcas conhecidas que poluem o nome principal
  limpo = limpo.replace(/\b(color\s+andina|hellmann\'?s|heinz|linea|sakura|quaker|yoki|dona\s+benta|tio\s+jo[aã]o|camil|dr\.?\s*oetker|nestl[eé]|garoto|lacta|bauducco|pil[aã]o|melitta|3\s*cora[cç][oõ]es|tres\s*cora[cç][oõ]es|qualy|sadia|perdig[aã]o|seara|danone|vigor|itamb[eé]|piracanjuba|parmalat|marat[aá]|zaeli|predilecta|elefante|pomarola|soya|liza|coamo|cocinero|borges|gallo|andorinha|carbonell|filippo\s+berio|sinh[aá]|uni[aã]o|da\s+barra|zero[-\s]*cal|finn|maguary|dafruta|camp|tang|clight|knorr|maggi|ajinomoto|arisco|fugini|quero|peixe|vitalle|liza|leve|adoro|cocamar|italac|cemil|tirol|batavo|elege|frimesa|aurora|panco|wickbold|plus\s+vita|pullman|visconti|parati|marilan|mabel|triunfo|adria|isabela|fortaleza|piraqu[eê]|vitarella|toddy|nescau|ovomaltine|downy|comfort|yp[eê]|ype|omo|brilhante|ariel|tixan|vanish|veja|cif|mr\s+m[uú]sculo|ajax|pinho\s+sol|lysoform|minuano|limpol|bombril|assolan|sanilux|harpic|pato|colgate|sorriso|oral[-\s]*b|sensodyne|close[-\s]*up|dove|lux|palmolive|protex|nivea|rexona|axe|monange|seda|pantene|elseve|clear|tresemm[eé]|personal|neve|milli|duetto|sublime|cotton|snob|scala|copacol|pif\s+paf|essential\s+nutrition|la\s+pastina|ruzene|real\s+thai)\b/gi, '');

  // Remove formatos de embalagem e apresentação
  limpo = limpo.replace(/\b(gotas|em\s+gotas|l[ií]quido|l[ií]quida|em\s+p[oó]|em\s+gr[aã]os|em\s+tiras|em\s+cubos|em\s+fatias|fatiado|fatiada|ralado|ralada|mo[ií]do|mo[ií]da|triturado|triturada|desidratado|desidratada|granulado|granulada|frasco|squeeze|vidro|lata|garrafa|pote|sach[eê]|pacote|envelope|caixa|tubo|refil|stand\s*up\s*pouch|tetra\s*pak|pack|d[uú]zia|bandeja|ma[cç]o|unidade)\b/gi, '');

  // Remove adjetivos comerciais e palavras de marketing
  limpo = limpo.replace(/\b(puro|pura|natural|artesanal|gourmet|premium|cl[aá]ssico|cl[aá]ssica|original|especial|especiais|tipo\s*\d+|novo\s+tipo\s*\d+|uht|crocante|crocantes|hidrop[oô]nica|fresco|fresca|frescos|frescas|fresquinho|fresquinha|selecionado|selecionada|selecionados|selecionadas|resfriado|resfriada|resfriados|resfriadas|congelado|congelada|congelados|congeladas|tradicional|tradicionais|nacional|nacionais|importado|importada|extra\s+virgem|antiss[eé]ptico|concentrado|concentrada|concentrados|nobre|nobres|longa\s+vida|zero\s+calorias|zero\s+a[cç][uú]car|sem\s+a[cç][uú]car|diet|light|refinado|refinada)\b/gi, '');

  // Remove medidas e números isolados com unidades (ex: 500g, 1kg, 75ml, 60ml, 30 un)
  limpo = limpo.replace(/\b\d+(?:[.,]\d+)?\s*(?:kg|g|gr|l|lt|litros?|ml|un|und|unidades?|pct|pacotes?|doses?|folhas?|sach[eê]s?|tabletes?|c[aá]psulas?)\b/gi, '');

  // Limpa múltiplos espaços
  limpo = limpo.replace(/\s{2,}/g, ' ').trim();

  // Limpa preposições/conjunções soltas nas extremidades
  limpo = limpo.replace(/^(?:de|da|do|dos|das|para|com|em|e)\s+/i, '');
  limpo = limpo.replace(/\s+(?:de|da|do|dos|das|para|com|em|e)$/i, '');

  // 3. Redução abrupta final para manter o nome enxuto (máximo 2 a 3 palavras principais)
  const palavras = limpo.split(/\s+/).filter(Boolean);
  if (palavras.length > 3) {
    limpo = palavras.slice(0, 3).join(' ');
  } else if (palavras.length === 0) {
    limpo = nome.trim();
  }

  return limpo || nome;
}

function alternarModoResumido() {
  AppState.modoResumido = !AppState.modoResumido;
  atualizarUIModoResumido();
  salvarEstado(true);
  if (AppState.abaAtiva === 'lista') {
    renderizarListaCompras();
  } else if (AppState.abaAtiva === 'despensa') {
    renderizarDespensa();
  } else if (AppState.abaAtiva === 'mercados') {
    renderizarComparadorDF();
  }
}

function atualizarUIModoResumido() {
  const ativo = !!AppState.modoResumido;

  // Sincroniza todos os botões de Resumir nomes nas cortinas de Comprar e Montar Lista
  const botoesSub = document.querySelectorAll('.btn-sub-resumir, #btn-sidebar-comprar-resumir, #btn-sidebar-modo-resumido');
  botoesSub.forEach(b => {
    if (ativo) {
      b.classList.add('modo-resumido-on');
      b.innerHTML = '<span class="ico-sub">📄</span> <span class="txt-sub">Completo</span>';
      b.title = 'Alternar para nomes completos e todas as variedades';
    } else {
      b.classList.remove('modo-resumido-on');
      b.innerHTML = '<span class="ico-sub">📝</span> <span class="txt-sub">Resumir nomes</span>';
      b.title = 'Alternar para nomes resumidos e simplificados';
    }
  });

  const btnHeader = document.getElementById('btn-toggle-resumir');
  if (btnHeader) {
    if (ativo) {
      btnHeader.classList.add('modo-resumido-on');
      btnHeader.innerHTML = '<span class="ico-modo">📄</span> <span class="txt-modo">Completo</span>';
      btnHeader.title = 'Alternar para nomes completos e todas as variedades';
    } else {
      btnHeader.classList.remove('modo-resumido-on');
      btnHeader.innerHTML = '<span class="ico-modo">📝</span> <span class="txt-modo">Resumir nomes</span>';
      btnHeader.title = 'Alternar para nomes resumidos e simplificados';
    }
  }

  const btnDespensa = document.getElementById('btn-resumir-despensa');
  if (btnDespensa) {
    if (ativo) {
      btnDespensa.classList.add('modo-resumido-on');
      btnDespensa.innerHTML = '📄 Completo';
      btnDespensa.title = 'Alternar para nomes completos e todas as variedades';
    } else {
      btnDespensa.classList.remove('modo-resumido-on');
      btnDespensa.innerHTML = '📝 Resumir nomes';
      btnDespensa.title = 'Alternar para nomes resumidos e simplificados';
    }
  }
}

// Atualiza a contagem 'xxx itens' na frente do botão MONTAR LISTA (Desktop e Mobile) — somente Lista de Compras normal (sem Compra Rápida)
function atualizarContadorSidebarMontar() {
  const badge = document.getElementById('sidebar-montar-itens-badge');
  const badgeMobile = document.getElementById('mobile-nav-badge-itens');
  const itensNormais = (AppState.listaAtiva || []).filter(i => !i.compraRapida);
  const selecionados = itensNormais.length > 0
    ? itensNormais.length
    : (AppState.catalogo ? AppState.catalogo.filter(i => i.selecionado).length : 0);
  if (badge) badge.textContent = `${selecionados} itens`;
  if (badgeMobile) badgeMobile.textContent = String(selecionados);
}

function abrirModalOpcoesHeader() {
  const modal = document.getElementById('modal-opcoes-header');
  if (!modal) return;
  if (modal.style.display !== 'none' && modal.style.display !== '') {
    fecharModal('modal-opcoes-header');
    return;
  }
  if (typeof fecharModalCompraRapida === 'function') {
    const modalCR = document.getElementById('modal-compra-rapida');
    if (modalCR && modalCR.style.display !== 'none' && modalCR.style.display !== '') {
      fecharModalCompraRapida();
    }
  }
  marcarBotaoNavegacaoExclusivo('config');
  const badge = document.getElementById('badge-status-cotado');
  if (badge) {
    badge.textContent = AppState.cotacaoAtiva ? 'Ativo' : 'Pausado';
    badge.style.background = AppState.cotacaoAtiva ? '#D1FAE5' : '#F1F5F9';
    badge.style.color = AppState.cotacaoAtiva ? '#065F46' : '#64748B';
  }
  atualizarVisualTema();
  atualizarVisualOpcaoCifrao();
  atualizarVisualOpcoesCardsHeader();
  atualizarVisualSliderTempoPesquisa();
  atualizarVisualFundoCompraRapida();
  atualizarBadgeItensExcluidosHeader();
  modal.style.display = 'flex';
}

function alternarExibirMarcaCard() {
  AppState.exibirMarcaCard = (AppState.exibirMarcaCard === false);
  localStorage.setItem('cfg_exibir_marca_card', String(AppState.exibirMarcaCard));
  salvarEstado(true);
  atualizarVisualOpcoesCardsHeader();
  renderizarTudo();
  mostrarNotificacaoToast(AppState.exibirMarcaCard ? '🏷️ Exibição de Marcas ativada nos cards.' : '🏷️ Exibição de Marcas ocultada.');
}

function alternarExibirFavoritoCard() {
  AppState.exibirFavoritoCard = (AppState.exibirFavoritoCard === false);
  localStorage.setItem('cfg_exibir_favorito_card', String(AppState.exibirFavoritoCard));
  salvarEstado(true);
  atualizarVisualOpcoesCardsHeader();
  renderizarTudo();
  mostrarNotificacaoToast(AppState.exibirFavoritoCard ? '⭐ Estrela de Favoritos ativada nos cards.' : '⭐ Estrela de Favoritos ocultada.');
}

function alternarExibirCompradorCard() {
  AppState.exibirCompradorCard = (AppState.exibirCompradorCard === false);
  localStorage.setItem('cfg_exibir_comprador_card', String(AppState.exibirCompradorCard));
  salvarEstado(true);
  atualizarVisualOpcoesCardsHeader();
  renderizarTudo();
  mostrarNotificacaoToast(AppState.exibirCompradorCard ? '✊ Exibição de Quem Pegou (Comprador) ativada.' : '✊ Exibição de Quem Pegou ocultada.');
}

function atualizarVisualOpcoesCardsHeader() {
  const bMarca = document.getElementById('badge-status-cfg-marca');
  if (bMarca) {
    const at = AppState.exibirMarcaCard !== false;
    bMarca.textContent = at ? 'Ativo' : 'Desativado';
    bMarca.style.background = at ? '#D1FAE5' : '#F1F5F9';
    bMarca.style.color = at ? '#065F46' : '#64748B';
  }
  const bFav = document.getElementById('badge-status-cfg-favorito');
  if (bFav) {
    const at = AppState.exibirFavoritoCard !== false;
    bFav.textContent = at ? 'Ativo' : 'Desativado';
    bFav.style.background = at ? '#D1FAE5' : '#F1F5F9';
    bFav.style.color = at ? '#065F46' : '#64748B';
  }
  const bComp = document.getElementById('badge-status-cfg-comprador');
  if (bComp) {
    const at = AppState.exibirCompradorCard !== false;
    bComp.textContent = at ? 'Ativo' : 'Desativado';
    bComp.style.background = at ? '#D1FAE5' : '#F1F5F9';
    bComp.style.color = at ? '#065F46' : '#64748B';
  }
}

function alternarExibicaoCifrao() {
  AppState.exibirCifrao = !AppState.exibirCifrao;
  salvarEstado(true);
  atualizarVisualOpcaoCifrao();
  renderizarTudo();
  mostrarNotificacaoToast(AppState.exibirCifrao ? '💲 Símbolo "R$" ativado nos preços.' : '✨ Preços exibidos de forma limpa (sem R$).');
}

function atualizarVisualOpcaoCifrao() {
  const badge = document.getElementById('badge-status-cifrao');
  if (badge) {
    const ativo = !!(AppState && AppState.exibirCifrao);
    badge.textContent = ativo ? 'Ativo' : 'Desativado';
    badge.style.background = ativo ? '#D1FAE5' : '#F1F5F9';
    badge.style.color = ativo ? '#065F46' : '#64748B';
  }
}

function alternarFundoCompraRapida() {
  AppState.fundoCompraRapidaClaro = (AppState.fundoCompraRapidaClaro === false);
  localStorage.setItem('cfg_fundo_cr_claro', String(AppState.fundoCompraRapidaClaro));
  salvarEstado(true);
  atualizarVisualFundoCompraRapida();
  renderizarListaCompras();
  mostrarNotificacaoToast(AppState.fundoCompraRapidaClaro ? '☀️ Fundo claro da Compra Rápida ativado.' : '🌙 Fundo escuro da Compra Rápida ativado.');
}

function atualizarVisualFundoCompraRapida() {
  const ativo = (AppState && AppState.fundoCompraRapidaClaro !== false);
  const badge = document.getElementById('badge-status-fundo-cr');
  if (badge) {
    badge.textContent = ativo ? 'Ativo' : 'Desativado';
    badge.style.background = ativo ? '#D1FAE5' : '#F1F5F9';
    badge.style.color = ativo ? '#065F46' : '#64748B';
  }
  if (document.body) {
    document.body.classList.toggle('cr-fundo-claro', ativo);
  }
  if (document.documentElement) {
    document.documentElement.classList.toggle('cr-fundo-claro', ativo);
  }
}

// Gerenciador de Tema Escuro / Claro
function inicializarTema() {
  const temaSalvo = localStorage.getItem('app_tema') || 'dark';
  aplicarTema(temaSalvo);
}

function aplicarTema(tema) {
  const isDark = (tema === 'dark');
  document.documentElement.setAttribute('data-theme', isDark ? 'dark' : 'light');
  document.documentElement.classList.toggle('tema-escuro', isDark);
  if (document.body) {
    document.body.classList.toggle('tema-escuro', isDark);
  }
  const metaTheme = document.querySelector('meta[name="theme-color"]');
  if (metaTheme) {
    metaTheme.setAttribute('content', isDark ? '#0F172A' : '#4F46E5');
  }
  localStorage.setItem('app_tema', isDark ? 'dark' : 'light');
  atualizarVisualTema();
}

function alternarTemaEscuro() {
  const atual = localStorage.getItem('app_tema') || 'dark';
  const novoTema = (atual === 'dark') ? 'light' : 'dark';
  aplicarTema(novoTema);
}

function atualizarVisualTema() {
  const isDark = ((localStorage.getItem('app_tema') || 'dark') === 'dark');
  const badge = document.getElementById('badge-status-tema');
  const label = document.getElementById('label-tema-escuro');
  const icoRapido = document.getElementById('ico-tema-rapido');
  const btnRapido = document.getElementById('btn-tema-rapido');
  if (badge) {
    badge.textContent = isDark ? 'Escuro' : 'Diurno';
    badge.style.background = isDark ? '#312E81' : '#FEF3C7';
    badge.style.color = isDark ? '#C7D2FE' : '#B45309';
  }
  if (label) {
    label.textContent = isDark ? '🌙 Tema Escuro / Diurno' : '☀️ Tema Diurno / Escuro';
  }
  if (icoRapido) {
    icoRapido.textContent = isDark ? '☀️' : '🌙';
  }
  if (btnRapido) {
    btnRapido.title = isDark ? 'Mudar para Tema Diurno' : 'Mudar para Tema Escuro';
  }
}

function navegarParaAba(abaId) {
  alternarAbaApp(abaId, true);
}

// Alterna e aplica os filtros dinâmicos de cotação:
// 1. 'mais_baratos': menor preço item a item e itens mais baratos primeiro
// 2. 'maioria_barata': mercado campeão global com preços mais em conta
// 3. 'sugerir': melhor combinação custo-benefício (atacado para pesados/básicos + feira/mercado para frescos)
function aplicarModoCotacao(modo) {
  AppState.modoCotacao = modo;
  AppState.cotacaoAtiva = true;
  atualizarVisualBotaoCotar();

  // Atualiza visual dos chips de modo de cotação
  const idsModos = ['mais-baratos', 'alfabetico', 'maioria-barata', 'sugerir'];
  idsModos.forEach(idSuffix => {
    const el = document.getElementById(`modo-${idSuffix}`);
    if (el) {
      if (idSuffix === modo.replace('_', '-')) {
        el.classList.add('ativo');
      } else {
        el.classList.remove('ativo');
      }
    }
  });

  if (AppState.listaAtiva.length === 0) {
    return;
  }

  const redesDisponiveis = Object.keys(MERCADOS_DF);

  if (modo === 'mais_baratos') {
    // 1. MODO MAIS BARATOS: Cada item recebe o menor preço entre todos os mercados
    AppState.listaAtiva.forEach(item => {
      let menorPreco = Infinity;
      let melhorRede = null;

      redesDisponiveis.forEach(r => {
        const p = obterPrecoEstimadoMercado(item, r);
        if (p > 0 && p < menorPreco) {
          menorPreco = p;
          melhorRede = r;
        }
      });

      if (menorPreco < Infinity) {
        item.preco = menorPreco;
        item.origemPreco = melhorRede;
      }
    });
  } else if (modo === 'maioria_barata') {
    // 2. MODO MAIORIA BARATA: Identifica o mercado onde o carrinho total fica mais barato
    const totaisRede = {};
    redesDisponiveis.forEach(r => { totaisRede[r] = 0; });

    AppState.listaAtiva.forEach(item => {
      const qtde = item.qtde || 1;
      redesDisponiveis.forEach(r => {
        totaisRede[r] += qtde * obterPrecoEstimadoMercado(item, r);
      });
    });

    const redeCampeã = redesDisponiveis.sort((a, b) => totaisRede[a] - totaisRede[b])[0] || 'atacadao';

    AppState.listaAtiva.forEach(item => {
      const p = obterPrecoEstimadoMercado(item, redeCampeã);
      if (p > 0) {
        item.preco = p;
        item.origemPreco = redeCampeã;
      }
    });
  } else if (modo === 'sugerir') {
    // 3. MODO A SUGERIR (Custo-Benefício Inteligente):
    // Básicos, Grãos, Carnes e Limpeza pesada -> Atacado mais próximo (Atacadão / Dia a Dia)
    // Hortifrúti, Laticínios e Padaria -> Mercados com boa oferta fresca (Assaí / Carrefour)
    AppState.listaAtiva.forEach(item => {
      const cat = (item.categoria || deduzirCategoria(item.nome)).toLowerCase();
      let redeSugerida = 'atacadao';

      if (cat.includes('horti') || cat.includes('latic') || cat.includes('padaria')) {
        redeSugerida = 'assai';
      } else {
        redeSugerida = 'atacadao';
      }

      const p = obterPrecoEstimadoMercado(item, redeSugerida);
      if (p > 0) {
        item.preco = p;
        item.origemPreco = redeSugerida;
      }
    });
  } else if (modo === 'alfabetico') {
    // 4. MODO ALFABÉTICO: Mantém cotações existentes ou assegura preços do mercado de referência
    const ref = (AppState.mercadoReferencia && AppState.mercadoReferencia !== 'todos') ? AppState.mercadoReferencia : 'nenhum';
    if (ref !== 'nenhum') {
      AppState.listaAtiva.forEach(item => {
        if (!item.preco || item.preco <= 0) {
          const p = obterPrecoEstimadoMercado(item, ref);
          if (p > 0) {
            item.preco = p;
            item.origemPreco = ref;
          }
        }
      });
    }
  }

  salvarEstado(true);
  renderizarListaCompras();
  atualizarCardResumo();

  // Feedback visual nos inputs de preço em tempo real
  setTimeout(() => {
    const inputsPreco = document.querySelectorAll('.preco-input');
    inputsPreco.forEach(inp => {
      inp.style.transition = 'background-color 0.4s ease, border-color 0.4s ease';
      inp.style.backgroundColor = '#ECFDF5';
      inp.style.borderColor = '#10B981';
      setTimeout(() => {
        inp.style.backgroundColor = '';
        inp.style.borderColor = '';
      }, 900);
    });
  }, 40);
}

// Manter compatibilidade com chamadas anteriores
function pesquisarPrecosListaDF() {
  cotarPrecosDinamico();
}

function deduzirCategoria(nome) {
  if (!nome) return 'Diversos';
  const n = nome.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  if (n.includes('cerveja') || n.includes('chopp') || n.includes('refrigerante') || n.includes('coca') || n.includes('guarana') || n.includes('pepsi') || n.includes('fanta') || n.includes('sprite') || n.includes('suco') || n.includes('agua mineral') || n.includes('agua com gas') || n.includes('agua sem gas') || n.includes('vinho') || n.includes('whisky') || n.includes('vodka') || n.includes('gin ') || n.includes('energetico') || n.includes('cha ') || n.includes('tonica') || n.includes('isotonico') || n.includes('gatorade') || n.includes('red bull') || n.includes('heineken') || n.includes('spaten') || n.includes('amstel') || n.includes('stella') || n.includes('corona')) {
    return 'Bebidas';
  } else if (n.includes('arroz') || n.includes('feijao') || n.includes('oleo') || n.includes('acucar') || n.includes('cafe') || n.includes('macarrao') || n.includes('farinha') || n.includes('sal ') || n.includes('achocolatado') || n.includes('toddy') || n.includes('tody') || n.includes('nescau') || n.includes('extrato') || n.includes('molho') || n.includes('milho') || n.includes('azeite') || n.includes('vinagre') || n.includes('atum') || n.includes('sardinha') || n.includes('maionese') || n.includes('ketchup') || n.includes('mostarda') || n.includes('azeitona') || n.includes('palmito') || n.includes('lentilha') || n.includes('grao-de-bico') || n.includes('aveia') || n.includes('granola')) {
    return 'Básicos e Grãos';
  } else if (n.includes('frango') || n.includes('carne') || n.includes('peixe') || n.includes('linguica') || n.includes('bife') || n.includes('alcatra') || n.includes('picanha') || n.includes('costela') || n.includes('maminha') || n.includes('patinho') || n.includes('acem') || n.includes('coxao') || n.includes('cupim') || n.includes('suino') || n.includes('porco') || n.includes('pernil') || n.includes('lombo') || n.includes('bacon') || n.includes('salsicha') || n.includes('tilapia') || n.includes('salmao') || n.includes('camarao') || n.includes('bacalhau')) {
    return 'Carnes e Proteínas';
  } else if (n.includes('leite') || n.includes('queijo') || n.includes('iogurte') || n.includes('manteiga') || n.includes('margarina') || n.includes('ovo') || n.includes('requeijao') || n.includes('presunto') || n.includes('peito de peru') || n.includes('salame') || n.includes('creme de leite') || n.includes('leite condensado') || n.includes('nata') || n.includes('ricota') || n.includes('parmesao') || n.includes('mussarela')) {
    return 'Laticínios e Frios';
  } else if (n.includes('detergente') || n.includes('amaciante') || n.includes('sabao') || n.includes('qboa') || n.includes('cloro') || n.includes('limpeza') || n.includes('desinfetante') || n.includes('esponja') || n.includes('alvejante') || n.includes('vanish') || n.includes('veja') || n.includes('pinho') || n.includes('lustra moveis') || n.includes('rodo') || n.includes('vassoura') || n.includes('pano de chao') || n.includes('pano de prato') || n.includes('saco de lixo') || (n.includes('escova') && (n.includes('roupa') || n.includes('lavar') || n.includes('sanitaria') || n.includes('vaso')))) {
    return 'Limpeza';
  } else if (n.includes('shampoo') || n.includes('condicionador') || n.includes('sabonete') || n.includes('dente') || n.includes('papel higienico') || n.includes('fio dental') || n.includes('desodorante') || n.includes('cabelo') || n.includes('pente') || n.includes('hidratante') || n.includes('protetor solar') || n.includes('barbear') || n.includes('absorvente') || n.includes('fralda') || n.includes('cotonete') || (n.includes('escova') && !n.includes('roupa') && !n.includes('lavar') && !n.includes('vaso'))) {
    return 'Higiene';
  } else if (n.includes('maca') || n.includes('banana') || n.includes('tomate') || n.includes('cebola') || n.includes('alho') || n.includes('batata') || n.includes('legume') || n.includes('cenoura') || n.includes('fruta') || n.includes('laranja') || n.includes('limao') || n.includes('abacaxi') || n.includes('melancia') || n.includes('melao') || n.includes('uva') || n.includes('morango') || n.includes('manga') || n.includes('abacate') || n.includes('alface') || n.includes('couve') || n.includes('brocolis') || n.includes('rucula') || n.includes('cheiro verde') || n.includes('chuchu') || n.includes('abobrinha') || n.includes('berinjela') || n.includes('pepino') || n.includes('pimentao') || n.includes('mandioca') || n.includes('quiabo')) {
    return 'Hortifrúti';
  } else if (n.includes('pao') || n.includes('biscoito') || n.includes('bolacha') || n.includes('torrada') || n.includes('bolo') || n.includes('croissant') || n.includes('waffle') || n.includes('salgadinho') || n.includes('snack') || n.includes('pipoca') || n.includes('amendoim') || n.includes('chocolate') || n.includes('bombom') || n.includes('barra de cereal') || n.includes('sorvete') || n.includes('picole')) {
    return 'Padaria e Lanches';
  }
  return 'Diversos';
}

function adicionarProdutoPorTexto(textoCompleto) {
  // Tenta extrair quantidade caso comece com número (ex: "3 Leites" ou "2x Sabão")
  let qtde = 1;
  let nome = textoCompleto;

  const match = textoCompleto.match(/^(\d+)(x|\s+)(.+)/i);
  if (match) {
    qtde = parseInt(match[1], 10);
    nome = match[3].trim();
  }

  // Dedução de Categoria e Ícone 2D inteligente
  const iconeDetectado = detectarChaveIcone(nome);
  let categoria = 'Diversos';

  // Buscar se já existe no catálogo para reaproveitar preço anterior e categoria
  const doCatalogo = AppState.catalogo.find(c => c.nome.toLowerCase().includes(nome.toLowerCase()));
  let ultimoPreco = 0;
  let dataUltimoPreco = '';

  if (doCatalogo) {
    categoria = doCatalogo.categoria;
    ultimoPreco = doCatalogo.ultimoPreco || 0;
    dataUltimoPreco = doCatalogo.dataUltimoPreco || '';
  } else {
    categoria = deduzirCategoria(nome);
  }

  // Detectar marca (ex: Piracanjuba, Leitíssimo, Ninho, OMO, etc.)
  const marcaDetectada = detectarMarca(nome) || (doCatalogo ? doCatalogo.marca : null);

  // Se o item não tem preço definido e o usuário quer cotação automática de Brasília
  let precoFinal = ultimoPreco;
  if (precoFinal === 0) {
    const ref = AppState.mercadoReferencia && AppState.mercadoReferencia !== 'todos' ? AppState.mercadoReferencia : 'nenhum';
    precoFinal = obterPrecoEstimadoMercado({ nome, icone: iconeDetectado, marca: marcaDetectada, preco: 0 }, ref);
  }

  // Se já existe no catálogo, marca como selecionado e atualiza quantidade/marca
  if (doCatalogo) {
    doCatalogo.selecionado = true;
    doCatalogo.comprado = false;
    doCatalogo.precoRegistradoMercado = 0;
    doCatalogo.qtde = (doCatalogo.qtde || 0) + qtde;
    doCatalogo.adicionadoPor = AppState.usuarioAtivo || 'Irandy';
    doCatalogo.adicionadoEm = Date.now();
    doCatalogo.novoPedidoCasa = (AppState.abaAtiva === 'despensa');
    if (marcaDetectada) doCatalogo.marca = marcaDetectada;
    if (precoFinal > 0) doCatalogo.preco = precoFinal;
    registrarTimestampModificacaoItem(doCatalogo.id);
  } else {
    // Adiciona ao catálogo como selecionado
    const novoCat = {
      id: 'c_' + Date.now() + '_' + Math.floor(Math.random() * 1000),
      nome: capitalizar(nome),
      marca: marcaDetectada,
      categoria: categoria,
      icone: iconeDetectado,
      precoMedioDF: precoFinal,
      preco: precoFinal,
      ultimoPreco: precoFinal,
      dataUltimoPreco: dataUltimoPreco || new Date().toISOString().slice(0, 10),
      selecionado: true,
      comprado: false,
      precoRegistradoMercado: 0,
      qtde: qtde,
      adicionadoPor: AppState.usuarioAtivo || 'Irandy',
      adicionadoEm: Date.now(),
      novoPedidoCasa: (AppState.abaAtiva === 'despensa')
    };
    AppState.catalogo.push(novoCat);
    registrarTimestampModificacaoItem(novoCat.id);
  }

  sincronizarListaAtivaComCatalogo();

  registrarEventoSincronizacao('adicionado', [capitalizar(nome)]);

  salvarEstado(true);
  renderizarListaCompras();
  renderizarDespensa();
  atualizarCardResumo();
}

// Gerenciamento de Marcas com Busca e Filtro em Tempo Real (Cortina Popover)
let itemEmEdicaoMarcaId = null;
let marcasDisponiveisAtuais = [];
let cortinaMarcasItemAbertoId = null;

function alterarMarcaItem(id, btnEl, ev) {
  if (ev) {
    ev.stopPropagation();
  }
  const modal = document.getElementById('modal-marcas');
  // Efeito toggle: se já estiver aberto para este mesmo item, fecha a cortina
  if (modal && modal.style.display !== 'none' && cortinaMarcasItemAbertoId === id) {
    fecharCortinaMarcas();
    return;
  }
  abrirCortinaMarcas(id, btnEl);
}

function abrirModalMarcas(id, btnEl) {
  abrirCortinaMarcas(id, btnEl);
}

function abrirCortinaMarcas(id, btnEl) {
  let item = AppState.listaAtiva.find(i => String(i.id) === String(id));
  if (!item) {
    item = AppState.catalogo.find(i => String(i.id) === String(id));
  }
  if (!item) return;

  // Saneamento preventivo para hortifrúti
  sanearItemHortifrutiSeCorrompido(item);

  itemEmEdicaoMarcaId = item.id;
  cortinaMarcasItemAbertoId = item.id;

  const modal = document.getElementById('modal-marcas');
  const iconeBox = document.getElementById('modal-marca-icone');
  const titulo = document.getElementById('modal-marca-titulo');
  const inputCustom = document.getElementById('input-marca-custom');

  const iconeSvg = (typeof obterIcone2D === 'function') ? obterIcone2D(item.nome, item.icone) : '';
  if (iconeBox) iconeBox.innerHTML = iconeSvg;
  if (titulo) titulo.textContent = item.nome.toUpperCase();
  if (inputCustom) inputCustom.value = '';

  const chaveIcone = item.icone || detectarChaveIcone(item.nome);
  marcasDisponiveisAtuais = obterMarcasParaProduto(chaveIcone, item.nome);

  // Renderiza a lista de marcas completa inicial
  filtrarMarcasRealtime('');

  if (modal) {
    modal.style.display = 'flex';
    // Reinicia animação de cortina descendo
    modal.style.animation = 'none';
    void modal.offsetHeight; // Força reflow
    modal.style.animation = 'cortinaDescerSuave 0.24s cubic-bezier(0.16, 1, 0.3, 1) forwards';

    if (btnEl && typeof btnEl.getBoundingClientRect === 'function') {
      const rect = btnEl.getBoundingClientRect();
      const larguraPopover = Math.min(340, window.innerWidth - 24);
      let left = rect.left;
      
      // Ajuste se ultrapassar a borda direita da tela
      if (left + larguraPopover > window.innerWidth - 12) {
        left = window.innerWidth - larguraPopover - 12;
      }
      if (left < 12) left = 12;

      let top = rect.bottom + 6;
      const alturaEstimada = 330;
      // Se não couber embaixo, projeta para cima do botão
      if (top + alturaEstimada > window.innerHeight - 10 && rect.top > alturaEstimada) {
        top = Math.max(10, rect.top - alturaEstimada - 6);
      }

      modal.style.top = `${top}px`;
      modal.style.left = `${left}px`;
    } else {
      modal.style.top = '100px';
      modal.style.left = 'calc(50% - 170px)';
    }

    setTimeout(() => {
      if (inputCustom) inputCustom.focus();
    }, 60);
  }
}

function fecharCortinaMarcas() {
  const modal = document.getElementById('modal-marcas');
  if (!modal || modal.style.display === 'none') return;
  cortinaMarcasItemAbertoId = null;
  modal.style.display = 'none';
}

// Fechar cortina ao clicar fora
document.addEventListener('click', (ev) => {
  const modal = document.getElementById('modal-marcas');
  if (!modal || modal.style.display === 'none') return;
  if (modal.contains(ev.target) || (ev.target.closest && ev.target.closest('.btn-marca-listbox-tag, .btn-marca-criar-lista'))) {
    return;
  }
  fecharCortinaMarcas();
});

// Fechar cortina ao rolar a página para não ficar flutuando desencaixada
window.addEventListener('scroll', () => {
  const modal = document.getElementById('modal-marcas');
  if (modal && modal.style.display !== 'none') {
    fecharCortinaMarcas();
  }
}, { passive: true });

// Filtra e exibe marcas em tempo real conforme o usuário digita
function filtrarMarcasRealtime(texto) {
  const listbox = document.getElementById('modal-marca-listbox');
  if (!listbox) return;

  const item = AppState.listaAtiva.find(i => String(i.id) === String(itemEmEdicaoMarcaId))
            || AppState.catalogo.find(i => String(i.id) === String(itemEmEdicaoMarcaId));
  const chaveIcone = item ? (item.icone || detectarChaveIcone(item.nome)) : '';
  const termo = (texto || '').trim().toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");

  let html = '';

  // 1. Preço base sem marca
  let precoBasePadrao = 0;
  if (item) {
    const padrao = CATALOGO_PADRAO_EXPANDIDO.find(p => p.id === item.id || p.id === item.catalogoId || p.nome.toLowerCase().trim() === item.nome.toLowerCase().trim())
                || AppState.catalogo.find(c => c.id === item.id || c.id === item.catalogoId || c.nome.toLowerCase().trim() === item.nome.toLowerCase().trim());
    if (padrao && padrao.precoMedioDF > 0) {
      precoBasePadrao = padrao.precoMedioDF;
    } else if (COTACOES_DF[chaveIcone] && COTACOES_DF[chaveIcone].atacadao) {
      precoBasePadrao = COTACOES_DF[chaveIcone].atacadao;
    } else if (item.precoPadraoOriginal && Number(item.precoPadraoOriginal) > 0) {
      precoBasePadrao = Number(item.precoPadraoOriginal);
    } else if (!item.marca && item.preco > 0) {
      precoBasePadrao = Number(item.preco);
    }
  }
  if (!precoBasePadrao || precoBasePadrao <= 0) {
    precoBasePadrao = (COTACOES_DF[chaveIcone] && COTACOES_DF[chaveIcone].atacadao) ? COTACOES_DF[chaveIcone].atacadao : 3.00;
  }

  if (!termo) {
    const isSemMarca = !item || !item.marca;
    const classeSemMarca = isSemMarca ? 'selecionada' : '';
    const checkSemMarca = isSemMarca ? '<span class="listbox-check-ico">✓</span>' : '';

    html += `
      <div class="listbox-opcao sem-marca ${classeSemMarca}" 
           onclick="selecionarMarcaModal(null, ${precoBasePadrao})">
        <div class="listbox-opcao-nome">
          <span class="ico-check-placeholder">${checkSemMarca}</span>
          <span>⚪ Sem marca específica (Preço padrão)</span>
        </div>
        <div class="listbox-opcao-preco">
          <span>${formatarMoeda(precoBasePadrao)}</span>
        </div>
      </div>
    `;
  }

  // 2. Marcas correspondentes da base
  let marcasFiltradas = marcasDisponiveisAtuais;
  if (termo) {
    marcasFiltradas = marcasDisponiveisAtuais.filter(m => {
      const nomeNorm = m.nome.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
      return nomeNorm.includes(termo);
    });
  }

  marcasFiltradas.forEach(m => {
    const isAtual = item && item.marca && item.marca.toLowerCase() === m.nome.toLowerCase();
    const classeSel = isAtual ? 'selecionada' : '';
    const checkIco = isAtual ? '<span class="listbox-check-ico">✓</span>' : '';
    const nomeEscapado = m.nome.replace(/'/g, "\\'");

    html += `
      <div class="listbox-opcao ${classeSel}" 
           onclick="selecionarMarcaModal('${nomeEscapado}', ${m.preco})">
        <div class="listbox-opcao-nome">
          <span class="ico-check-placeholder">${checkIco}</span>
          <span>${m.nome}</span>
        </div>
        <div class="listbox-opcao-preco">
          <span>${formatarMoeda(m.preco)}</span>
          <span class="listbox-mercado-tag">${m.emoji} ${m.mercado}</span>
        </div>
      </div>
    `;
  });

  // 3. Se digitou algo que não bate 100% com nenhuma marca exata da lista, adiciona opção dinâmica imediata
  if (termo) {
    const existeExato = marcasDisponiveisAtuais.some(m => 
      m.nome.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "") === termo
    );

    if (!existeExato) {
      const marcaNomeCustom = capitalizar(texto.trim());
      const nomeEscapadoCustom = marcaNomeCustom.replace(/'/g, "\\'");
      // Estimar preço específico para este item no atacado DF
      const precoEstimado = (marcasFiltradas.length > 0) ? marcasFiltradas[0].preco : precoBasePadrao;

      html = `
        <div class="listbox-opcao selecionada" 
             style="border-color: var(--primary); background: #EEF2FF;"
             onclick="selecionarMarcaModal('${nomeEscapadoCustom}', ${precoEstimado})">
          <div class="listbox-opcao-nome">
            <span class="listbox-check-ico">✨</span>
            <span style="font-weight: 700; color: var(--primary);">${marcaNomeCustom}</span>
          </div>
          <div class="listbox-opcao-preco">
            <span>${formatarMoeda(precoEstimado)}</span>
            <span class="listbox-mercado-tag">🟠 Atacadão</span>
          </div>
        </div>
      ` + html;
    }
  }

  listbox.innerHTML = html;
}

function obterMarcasParaProduto(chaveIcone, nomeItem) {
  const lista = [];
  const marcasVistas = new Set();
  const nomeNorm = (nomeItem || '').toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");

  // IDENTIFICAÇÃO CRÍTICA DE HORTIFRÚTI / VERDURAS / FOLHAS / LEGUMES / FRUTAS
  const isHortifruti = chaveIcone === 'folhas' || chaveIcone === 'legumes' || chaveIcone === 'fruta' ||
    nomeNorm.includes('couve') || nomeNorm.includes('alface') || nomeNorm.includes('rucula') ||
    nomeNorm.includes('espinafre') || nomeNorm.includes('cheiro verde') || nomeNorm.includes('agriao') ||
    nomeNorm.includes('repolho') || nomeNorm.includes('acelga') || nomeNorm.includes('hortela') ||
    nomeNorm.includes('tomate') || nomeNorm.includes('cebola') || nomeNorm.includes('batata') ||
    nomeNorm.includes('banana') || nomeNorm.includes('melancia') || nomeNorm.includes('maca') ||
    nomeNorm.includes('laranja') || nomeNorm.includes('abacaxi') || nomeNorm.includes('cenoura') ||
    nomeNorm.includes('chuchu') || nomeNorm.includes('abobrinha') || nomeNorm.includes('berinjela');

  // HORTIFRÚTI NÃO PODE NUNCA CASAR COM LATICÍNIOS OU PRODUTOS INDUSTRIALIZADOS!
  // (Impede o absurdo de Couve Manteiga receber marcas de laticínio como Itambé, Batavo ou Aviação)
  if (isHortifruti) {
    const padraoItem = CATALOGO_PADRAO_EXPANDIDO.find(p => p.nome.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "") === nomeNorm)
                    || AppState.catalogo.find(c => c.nome.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "") === nomeNorm);
    const precoRef = padraoItem && padraoItem.precoMedioDF > 0 ? padraoItem.precoMedioDF : 3.00;

    return [
      { nome: 'Produtor Local DF', preco: Number((precoRef * 0.95).toFixed(2)), mercado: 'Atacadão', emoji: '🟠' },
      { nome: 'Feira / Ceasa DF', preco: Number((precoRef * 0.90).toFixed(2)), mercado: 'Dia a Dia', emoji: '🔴' },
      { nome: 'Orgânico Certificado', preco: Number((precoRef * 1.35).toFixed(2)), mercado: 'Big Box', emoji: '🟢' },
      { nome: 'Hidropônico', preco: Number((precoRef * 1.20).toFixed(2)), mercado: 'Assaí', emoji: '🔵' }
    ];
  }

  // 1. Marcas da Despensa — prioriza correspondência mais específica
  let pDespensa = null;
  if (nomeNorm.includes('integral') || chaveIcone === 'arroz_integral') {
    pDespensa = PRODUTOS_DESPENSA_MARCAS.find(p => p.id === 'p_arroz_int');
  } else if ((nomeNorm.includes('arroz') && (nomeNorm.includes('1kg') || nomeNorm.includes('1 kg') || nomeNorm.includes('arboreo') || nomeNorm.includes('jasmim'))) || chaveIcone === 'arroz_1kg') {
    pDespensa = PRODUTOS_DESPENSA_MARCAS.find(p => p.id === 'p_arroz_1kg');
  } else if ((nomeNorm.includes('feijao') && (nomeNorm.includes('preto') || nomeNorm.includes('vermelho') || nomeNorm.includes('rajado'))) || chaveIcone === 'feijao_preto') {
    pDespensa = PRODUTOS_DESPENSA_MARCAS.find(p => p.id === 'p_feijao_preto');
  } else if (nomeNorm.includes('dente') || nomeNorm.includes('dental') || nomeNorm.includes('creme dental') || nomeNorm.includes('pasta') || chaveIcone === 'dente') {
    pDespensa = PRODUTOS_DESPENSA_MARCAS.find(p => p.id === 'p_dente');
  }

  if (!pDespensa) {
    pDespensa = PRODUTOS_DESPENSA_MARCAS.find(p => {
      // Bloqueio rigoroso: p_manteiga só casa se NÃO for verdura nem feijão
      if (p.id === 'p_manteiga' && (nomeNorm.includes('couve') || nomeNorm.includes('feijao') || chaveIcone === 'folhas')) {
        return false;
      }
      if (p.icone && p.icone === chaveIcone && chaveIcone !== 'padrao') {
        return true;
      }
      const pNomeNorm = p.nome.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
      const regexPalavra = new RegExp(`(^|\\s)${pNomeNorm}(\\s|$)`, 'i');
      return regexPalavra.test(nomeNorm);
    });
  }

  if (pDespensa && pDespensa.marcas) {
    pDespensa.marcas.forEach(m => {
      lista.push({
        nome: m.nome,
        preco: m.preco,
        mercado: m.mercado,
        emoji: m.emoji
      });
      marcasVistas.add(m.nome.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, ""));
    });
  }

  // 2. Marcas do catálogo de Cotações DF
  const prefixo = `${chaveIcone}:`;
  Object.keys(COTACOES_MARCAS_DF).forEach(chave => {
    if (chave.startsWith(prefixo)) {
      const nomeMarcaRaw = chave.replace(prefixo, '');
      const nomeMarca = capitalizar(nomeMarcaRaw);
      const chaveNorm = nomeMarca.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");

      if (!marcasVistas.has(chaveNorm)) {
        const cotacoes = COTACOES_MARCAS_DF[chave];
        let menorPreco = Infinity;
        let mercadoNome = 'Atacadão';
        let emoji = '🟠';

        const refMercado = (AppState.mercadoReferencia && AppState.mercadoReferencia !== 'todos' && AppState.mercadoReferencia !== 'nenhum') 
          ? AppState.mercadoReferencia 
          : null;

        if (refMercado && cotacoes[refMercado]) {
          menorPreco = cotacoes[refMercado];
          mercadoNome = MERCADOS_DF[refMercado]?.nome || 'Atacadão';
          emoji = MERCADOS_DF[refMercado]?.emoji || '🟠';
        } else {
          Object.entries(cotacoes).forEach(([mId, pVal]) => {
            if (pVal < menorPreco) {
              menorPreco = pVal;
              mercadoNome = MERCADOS_DF[mId]?.nome || 'Atacadão';
              emoji = MERCADOS_DF[mId]?.emoji || '🟠';
            }
          });
        }

        lista.push({
          nome: nomeMarca,
          preco: menorPreco,
          mercado: mercadoNome,
          emoji: emoji
        });
        marcasVistas.add(chaveNorm);
      }
    }
  });

  return lista;
}

// Seleciona e salva imediatamente a marca no produto
function selecionarMarcaModal(marca, preco) {
  if (!itemEmEdicaoMarcaId) return;

  let item = AppState.listaAtiva.find(i => String(i.id) === String(itemEmEdicaoMarcaId))
          || AppState.catalogo.find(i => String(i.id) === String(itemEmEdicaoMarcaId));
  if (!item) {
    const tituloEl = document.getElementById('modal-marca-titulo');
    const nomeModal = tituloEl ? tituloEl.textContent.trim().toLowerCase() : '';
    item = AppState.listaAtiva.find(i => i.nome.toLowerCase() === nomeModal)
        || AppState.catalogo.find(i => i.nome.toLowerCase() === nomeModal);
  }
  if (!item) return;

  // Atualiza marca
  const marcaFinal = marca ? capitalizar(marca) : null;
  item.marca = marcaFinal;

  // Atualiza preço imediatamente sincronizado
  const precoNum = Number(preco);
  const ref = (AppState.mercadoReferencia && AppState.mercadoReferencia !== 'todos') ? AppState.mercadoReferencia : 'nenhum';

  if (!isNaN(precoNum) && precoNum > 0) {
    item.preco = precoNum;
    item.precoReferencia = precoNum;
    item.ultimoPreco = precoNum;
    if (!item.precosMercados) item.precosMercados = {};
    if (ref !== 'nenhum') {
      item.precosMercados[ref] = precoNum;
      item.origemPreco = ref;
    }
  } else {
    item.preco = obterPrecoEstimadoMercado(item, ref);
    item.ultimoPreco = item.preco;
  }

  // Sincroniza também no catálogo da despensa e na lista ativa
  const catItem = AppState.catalogo.find(p => String(p.id) === String(item.id) || String(p.id) === String(item.catalogoId));
  if (catItem) {
    catItem.marca = marcaFinal;
    catItem.preco = item.preco;
    catItem.ultimoPreco = item.preco;
    if (ref !== 'nenhum' && item.preco > 0) {
      if (!catItem.precosMercados) catItem.precosMercados = {};
      catItem.precosMercados[ref] = item.preco;
    }
  }
  const itemAtivo = AppState.listaAtiva.find(i => String(i.id) === String(item.id) || String(i.catalogoId) === String(item.id));
  if (itemAtivo && itemAtivo !== item) {
    itemAtivo.marca = marcaFinal;
    itemAtivo.preco = item.preco;
    itemAtivo.ultimoPreco = item.preco;
  }

  // Persiste no LocalStorage e Nuvem Firebase
  salvarEstado(true);

  // Fecha o modal e atualiza a interface
  fecharModal('modal-marcas');
  renderizarListaCompras();
  atualizarCardResumo();
  if (AppState.abaAtiva === 'mercados') renderizarComparadorDF();
  if (AppState.abaAtiva === 'despensa') renderizarDespensa();

  // Feedback visual no card do produto salvo
  setTimeout(() => {
    const cardEl = document.getElementById('card-item-' + item.id) || document.getElementById('card-despensa-' + item.id);
    if (cardEl) {
      cardEl.style.transition = 'all 0.4s ease';
      cardEl.style.boxShadow = '0 0 0 2px #10B981';
      setTimeout(() => { cardEl.style.boxShadow = ''; }, 1200);
    }
  }, 50);
}

function confirmarSalvarMarcaModal() {
  const inputCustom = document.getElementById('input-marca-custom');
  const valor = inputCustom ? inputCustom.value.trim() : '';

  if (valor) {
    // Se digitou uma marca, busca se tem preço cadastrado
    const chaveNorm = valor.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
    const match = marcasDisponiveisAtuais.find(m => 
      m.nome.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "") === chaveNorm
    );
    const precoFinal = match ? match.preco : null;
    selecionarMarcaModal(valor, precoFinal);
  } else {
    // Se não digitou, pega a primeira opção visível do listbox
    const primeiraOpcao = document.querySelector('#modal-marca-listbox .listbox-opcao');
    if (primeiraOpcao) {
      primeiraOpcao.click();
    } else {
      fecharModal('modal-marcas');
    }
  }
}

// Fechar modais ao pressionar tecla ESC (Hierárquico: 1º ESC fecha o 2º modal da direita, 2º ESC fecha o modal da esquerda)
window.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' || e.key === 'Esc' || e.keyCode === 27) {
    const modalPresets = document.getElementById('modal-presets-lista');
    const drawerPresets = document.getElementById('modal-presets-lado-direito');

    // Se o modal de Presets estiver aberto
    if (modalPresets && modalPresets.style.display !== 'none' && modalPresets.style.display !== '') {
      // Se a gaveta lateral direita (2º modal) estiver aberta, fecha primeiro ela!
      if (drawerPresets && drawerPresets.style.display !== 'none' && drawerPresets.style.display !== '') {
        fecharDetalhesPreset();
        e.preventDefault();
        e.stopPropagation();
        return;
      }
      // Se a gaveta já está fechada, fecha o modal principal (1º modal)
      fecharModalPresetsCompleto();
      e.preventDefault();
      e.stopPropagation();
      return;
    }

    // Outros modais abertos
    fecharModal('modal-opcoes-header');
    fecharModal('modal-perfil-usuario');
    fecharModal('modal-marcas');
    fecharModal('modal-subir-lista');
    fecharModal('modal-finalizar');
    fecharModal('modal-nuvem');
    fecharModal('modal-confirm-exclusao');
    fecharModal('modal-novo-item-despensa');
    fecharModal('modal-editar-nome-despensa');
    fecharModal('modal-confirmar-zerar');
    fecharModal('modal-nova-compra-historico');
    fecharModal('modal-confirm-excluir-compra');
  }
});

// Finalizar Compra no Supermercado (exclusivo da Lista de Compras normal, sem misturar com Compra Rápida)
function abrirModalFinalizarCompra(automatico = false) {
  const itensComprados = AppState.listaAtiva.filter(i => !i.compraRapida && i.comprado);
  if (itensComprados.length === 0) {
    mostrarNotificacaoToast("Nenhum item da lista marcado como pego no carrinho ainda!");
    return;
  }

  let totalComprado = 0;
  itensComprados.forEach(it => {
    totalComprado += ((it.qtde || 1) * (it.preco || 0));
  });

  const modal = document.getElementById('modal-finalizar');
  const valorEl = document.getElementById('modal-resumo-valor');
  const qtdeEl = document.getElementById('modal-resumo-qtde');

  if (valorEl) valorEl.textContent = formatarMoeda(totalComprado);
  if (qtdeEl) {
    qtdeEl.textContent = automatico 
      ? `🎉 Todos os ${itensComprados.length} itens da lista foram pegos no carrinho!`
      : `${itensComprados.length} itens marcados como pegos`;
  }
  
  if (modal) modal.style.display = 'flex';
}

function acionarFinalizarCompraMobile() {
  const itensListaNormal = (AppState.listaAtiva || []).filter(i => !i.compraRapida);
  if (itensListaNormal.length === 0) {
    mostrarNotificacaoToast("Sua lista de compras está vazia!");
    return;
  }
  const itensComprados = itensListaNormal.filter(i => i.comprado);
  if (itensComprados.length === 0) {
    mostrarNotificacaoToast("Marque os itens no carrinho [✓] para finalizar a compra.");
    return;
  }
  abrirModalFinalizarCompra(false);
}

function confirmarFinalizarCompra() {
  const nomeMercado = document.getElementById('input-nome-mercado').value.trim() || 'Supermercado';
  const itensComprados = AppState.listaAtiva.filter(i => !i.compraRapida && i.comprado);
  const hoje = new Date().toISOString();

  let totalComprado = 0;
  const listaItensHistorico = itensComprados.map(it => {
    // Registra no histórico ESTRITAMENTE o valor digitado ou falado pelo usuário (nunca valores de cotações)
    const precoUnit = (it.precoRegistradoMercado && Number(it.precoRegistradoMercado) > 0)
      ? Number(it.precoRegistradoMercado)
      : 0;
    const sub = (it.qtde || 1) * precoUnit;
    totalComprado += sub;

    // Atualiza catálogo com o novo preço e data somente se o usuário tiver informado um preço real
    const itemCat = AppState.catalogo.find(c => c.nome.toLowerCase() === it.nome.toLowerCase());
    if (itemCat && precoUnit > 0) {
      itemCat.ultimoPreco = precoUnit;
      itemCat.dataUltimoPreco = hoje.split('T')[0];
    }

    return {
      nome: it.nome,
      qtde: it.qtde || 1,
      preco: precoUnit,
      subtotal: sub
    };
  });

  // Grava no histórico
  const novaIdCompra = 'h_' + Date.now();
  AppState.historico.unshift({
    id: novaIdCompra,
    data: hoje,
    mercado: nomeMercado,
    total: totalComprado,
    itensQtd: itensComprados.length,
    itens: listaItensHistorico
  });
  if (typeof comprasExpandidasIds !== 'undefined') {
    comprasExpandidasIds.add(novaIdCompra);
  }

  // Desmarca no catálogo apenas os itens comprados da Lista de Compras normal (sem afetar Compra Rápida)
  itensComprados.forEach(it => {
    const cat = AppState.catalogo.find(c => String(c.id) === String(it.catalogoId || it.id) || c.nome.toLowerCase() === it.nome.toLowerCase());
    if (cat) {
      cat.selecionado = false;
      cat.comprado = false;
      cat.precoRegistradoMercado = 0;
      registrarTimestampModificacaoItem(cat.id);
    }
  });

  sincronizarListaAtivaComCatalogo();

  salvarEstado(true);
  fecharModal('modal-finalizar');
  renderizarTudo();
  mostrarNotificacaoToast("🎉 Compra finalizada com sucesso! Relatório gerado no Histórico.");
  
  // Abre diretamente o relatório do Histórico
  navegarParaAba('historico');
}

// Função chamada pelo botão de busca por voz
function acionarMicrofoneBusca() {
  const btnMic = document.getElementById('btn-mic-voz');
  if (btnMic) btnMic.click();
}

// Microfone / Reconhecimento de Fala (Web Speech API) - Otimizado para PC e Celular
function configurarReconhecimentoVoz() {
  const btnMic = document.getElementById('btn-mic-voz');
  const inputBusca = document.getElementById('input-novo-item');
  if (!btnMic) return;

  const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  
  if (!SpeechRecognition) {
    btnMic.title = "Voz não suportada neste navegador (Recomendamos Google Chrome ou Edge no PC)";
    btnMic.style.opacity = '0.6';
    btnMic.addEventListener('click', () => {
      mostrarNotificacaoToast("ℹ️ O reconhecimento por voz requer Google Chrome ou Microsoft Edge no PC.");
    });
    return;
  }

  btnMic.title = "Pesquisar por voz (Fale no PC ou Celular) [Atalho: Alt+V]";
  btnMic.style.opacity = '1';

  let recognition = null;
  try {
    recognition = new SpeechRecognition();
    recognition.lang = 'pt-BR';
    recognition.continuous = false;
    recognition.interimResults = false;
  } catch(e) {
    console.warn("Erro ao instanciar SpeechRecognition:", e);
  }

  let gravando = false;
  let placeholderOriginal = inputBusca ? inputBusca.placeholder : "Pesquisar ou adicionar item...";
  let timerRestaurarMic = null;

  function pararGravacao(delayRemoverEstiloMs = 0, sucesso = false) {
    gravando = false;
    if (inputBusca && inputBusca.placeholder.includes("Ouvindo")) {
      inputBusca.placeholder = placeholderOriginal;
    }
    if (timerRestaurarMic) {
      clearTimeout(timerRestaurarMic);
      timerRestaurarMic = null;
    }
    if (sucesso) {
      btnMic.classList.remove('gravando', 'ouvindo');
      btnMic.classList.add('mic-concluido-verde');
    }
    if (delayRemoverEstiloMs > 0) {
      timerRestaurarMic = setTimeout(() => {
        btnMic.classList.remove('gravando', 'ouvindo', 'mic-concluido-verde');
        btnMic.title = "Pesquisar por voz (Fale no PC ou Celular) [Atalho: Alt+V]";
      }, delayRemoverEstiloMs);
    } else {
      btnMic.classList.remove('gravando', 'ouvindo', 'mic-concluido-verde');
      btnMic.title = "Pesquisar por voz (Fale no PC ou Celular) [Atalho: Alt+V]";
    }
  }

  function iniciarGravacao() {
    if (!recognition) return;
    if (timerRestaurarMic) {
      clearTimeout(timerRestaurarMic);
      timerRestaurarMic = null;
    }
    try {
      recognition.start();
      gravando = true;
      btnMic.classList.add('gravando', 'ouvindo');
      btnMic.title = "Ouvindo... Diga o nome do item no microfone";
      if (inputBusca) {
        placeholderOriginal = inputBusca.placeholder;
        inputBusca.placeholder = "Ouvindo... Diga o produto a pesquisar...";
      }
    } catch (e) {
      console.error("Erro ao iniciar microfone:", e);
      pararGravacao(0);
    }
  }

  btnMic.addEventListener('click', (e) => {
    if (e) {
      e.preventDefault();
      e.stopPropagation();
    }
    if (!gravando) {
      iniciarGravacao();
    } else {
      try { recognition.stop(); } catch(e){}
      pararGravacao(0);
    }
  });

  // Atalho global no PC: Alt + V ativa a busca por voz
  window.addEventListener('keydown', (e) => {
    if (e.altKey && (e.key === 'v' || e.key === 'V')) {
      e.preventDefault();
      btnMic.click();
    }
  });

  if (recognition) {
    recognition.onresult = (event) => {
      const textoFalado = event.results[0][0].transcript;
      pararGravacao(2000, true); // Concluiu a fala: verde por 2s como feedback de sucesso
      localizarProdutoPorVoz(textoFalado);
    };

    recognition.onerror = (e) => {
      pararGravacao(2000);
      console.warn("[Voz Busca] Erro:", e.error);
      if (e.error === 'not-allowed' || e.error === 'service-not-allowed') {
        mostrarNotificacaoToast("⚠️ Microfone bloqueado no PC. Clique no ícone de cadeado na barra de endereços para permitir.");
      } else if (e.error === 'audio-capture') {
        mostrarNotificacaoToast("⚠️ Nenhum microfone detectado no computador. Conecte um microfone ou fone.");
      } else if (e.error === 'no-speech') {
        mostrarNotificacaoToast("🎙️ Nenhuma fala detectada. Fale mais próximo ao microfone.");
      } else if (e.error === 'network') {
        mostrarNotificacaoToast("⚠️ Sem conexão com o serviço de voz. Verifique sua internet.");
      }
    };

    recognition.onend = () => {
      if (gravando) {
        pararGravacao(2000);
      }
    };
  }
}

// Localiza o produto na lista ou catálogo através da voz sem JAMAIS adicionar quantidade
function localizarProdutoPorVoz(frase) {
  if (!frase) return;
  let termo = frase.toLowerCase().trim()
    .replace(/[.,!?]$/, '')
    .replace(/^(procurar|localizar|buscar|achar|onde está|onde fica)\s+/i, '')
    .trim();

  const inputBusca = document.getElementById('input-novo-item');
  if (inputBusca) {
    inputBusca.value = termo;
  }

  // Executa o filtro oficial de busca da aplicação
  aoDigitarBuscaTopo(termo);

  // Localiza e rola a tela suavemente até o item encontrado com destaque
  setTimeout(() => {
    const termoNorm = termo.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
    
    // Procura na Lista Ativa
    const itemEncontrado = AppState.listaAtiva.find(i => {
      const nomeNorm = (i.nome || '').toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
      return nomeNorm.includes(termoNorm);
    });

    if (itemEncontrado) {
      const trEl = document.getElementById(`tr-item-${itemEncontrado.id}`);
      if (trEl) {
        trEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
        trEl.classList.add('linha-destaque-voz');
        setTimeout(() => {
          trEl.classList.remove('linha-destaque-voz');
        }, 2200);
      }
    } else {
      // Se estiver no catálogo/despensa
      const prodCat = AppState.catalogo.find(p => {
        const nomeNorm = (p.nome || '').toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
        return nomeNorm.includes(termoNorm);
      });
      if (prodCat) {
        const cardEl = document.getElementById(`card-despensa-${prodCat.id}`);
        if (cardEl) {
          cardEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
          cardEl.classList.add('linha-destaque-voz');
          setTimeout(() => {
            cardEl.classList.remove('linha-destaque-voz');
          }, 2200);
        }
      }
    }
  }, 120);
}

// Modal de Nuvem e Compartilhamento
function abrirModalNuvem() {
  const modal = document.getElementById('modal-nuvem');
  
  // Preencher campos se já houver config
  if (FirebaseSync.config) {
    document.getElementById('fb-apikey').value = FirebaseSync.config.apiKey || '';
    document.getElementById('fb-projectid').value = FirebaseSync.config.projectId || '';
    document.getElementById('fb-appid').value = FirebaseSync.config.appId || '';
  }

  const linkEsposa = FirebaseSync.gerarLinkCompartilhamento();
  const boxLink = document.getElementById('box-link-esposa');
  if (linkEsposa) {
    boxLink.style.display = 'block';
    document.getElementById('input-link-esposa').value = linkEsposa;
  } else {
    boxLink.style.display = 'none';
  }

  modal.style.display = 'flex';
}

function fecharModal(id) {
  if (id === 'modal-marcas') {
    fecharCortinaMarcas();
    return;
  }
  const el = document.getElementById(id);
  if (el) el.style.display = 'none';
  if (id === 'modal-opcoes-header') {
    const modalCR = document.getElementById('modal-compra-rapida');
    if (modalCR && modalCR.style.display !== 'none' && modalCR.style.display !== '') {
      marcarBotaoNavegacaoExclusivo('compra-rapida');
    } else {
      marcarBotaoNavegacaoExclusivo(AppState.abaAtiva || 'lista');
    }
  }
}

function salvarConfigNuvem() {
  const apiKey = document.getElementById('fb-apikey').value.trim();
  const projectId = document.getElementById('fb-projectid').value.trim();
  const appId = document.getElementById('fb-appid').value.trim();

  if (!apiKey || !projectId) {
    alert("Por favor, preencha a API Key e o Project ID do seu Firebase.");
    return;
  }

  const config = {
    apiKey: apiKey,
    authDomain: `${projectId}.firebaseapp.com`,
    projectId: projectId,
    storageBucket: `${projectId}.appspot.com`,
    appId: appId || `1:${projectId}:web:app`
  };

  FirebaseSync.salvarConfig(config);
  inicializarNuvem();
  fecharModal('modal-nuvem');
  alert("✅ Configurações salvas! Conectando à nuvem Google...");
}

function copiarLinkEsposa() {
  const input = document.getElementById('input-link-esposa');
  input.select();
  input.setSelectionRange(0, 99999);
  navigator.clipboard.writeText(input.value).then(() => {
    alert("📋 Link copiado! Envie este link no WhatsApp da sua esposa. Ao abrir no celular dela, já estará 100% conectada na mesma lista que você!");
  }).catch(() => {
    alert("Copie o texto da caixa acima e envie para ela!");
  });
}

// Exportar Planilha CSV
function exportarParaPlanilhaCSV() {
  let csv = 'Categoria,Produto,Quantidade,Preco Unitario,Subtotal,Status\n';
  let total = 0;

  AppState.listaAtiva.forEach(item => {
    const subtotal = item.qtde * item.preco;
    total += subtotal;
    const status = item.comprado ? 'Comprado' : 'Pendente';
    csv += `"${item.categoria}","${item.nome}",${item.qtde},${item.preco.toFixed(2)},${subtotal.toFixed(2)},"${status}"\n`;
  });

  csv += `,,,TOTAL,${total.toFixed(2)},\n`;

  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.setAttribute("href", url);
  link.setAttribute("download", `lista_compras_${new Date().toISOString().slice(0,10)}.csv`);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

// Utilitários
function capitalizar(str) {
  if (!str) return '';
  return str.charAt(0).toUpperCase() + str.slice(1);
}

function formatarDataCurta(isoDateStr) {
  if (!isoDateStr) return '';
  const partes = isoDateStr.split('-');
  if (partes.length === 3) {
    return `${partes[2]}/${partes[1]}`;
  }
  return isoDateStr;
}

// Abre o modal bonito de confirmação do Zerar
function limparTudoEZerar() {
  const modal = document.getElementById('modal-confirmar-zerar');
  if (modal) modal.style.display = 'flex';
}

// Executa o Zerar de fato após confirmação no modal
function confirmarZerarTudo() {
  // Fecha o modal
  fecharModal('modal-confirmar-zerar');

  // Limpa localStorage
  localStorage.removeItem('app_compras_irandy_v2');

  // Reseta catálogo do zero, nenhum item selecionado
  AppState.catalogo = CATALOGO_PADRAO_EXPANDIDO.map(it => ({ ...it, selecionado: false, qtde: 1, comprado: false, origemPreco: null }));
  AppState.listaAtiva = [];
  AppState.itensExcluidos = [];
  AppState.cotacaoAtiva = true;
  AppState.modoCotacao = 'mais_baratos';

  salvarEstado(true);
  renderizarTudo();
}

// Alterna e gerencia a ordenação no Comparador de Mercados DF
function alternarOrdenacaoMercados(modo) {
  if (modo === 'alfabetico') {
    if (AppState.ordenacaoMercados === 'alfabetico_az') {
      AppState.ordenacaoMercados = 'alfabetico_za';
    } else {
      AppState.ordenacaoMercados = 'alfabetico_az';
    }
  } else if (modo === 'preco') {
    AppState.ordenacaoMercados = 'preco';
  } else {
    AppState.ordenacaoMercados = 'original';
  }

  salvarEstado(false);
  atualizarBotoesOrdenacaoMercados();
  renderizarComparadorDF();
}

function atualizarBotoesOrdenacaoMercados() {
  const btnAlfa = document.getElementById('btn-ordem-mercados-alfa');
  const btnPreco = document.getElementById('btn-ordem-mercados-preco');
  const btnOriginal = document.getElementById('btn-ordem-mercados-original');
  const labelAlfa = document.getElementById('label-ordem-mercados-alfa');

  const ordenacao = AppState.ordenacaoMercados || 'original';

  if (btnAlfa) {
    if (ordenacao === 'alfabetico_az') {
      btnAlfa.classList.add('ativo');
      if (labelAlfa) labelAlfa.textContent = 'Alfabético (A ➔ Z)';
      btnAlfa.title = "Ordenado de A a Z. Clique para inverter (Z a A)";
    } else if (ordenacao === 'alfabetico_za') {
      btnAlfa.classList.add('ativo');
      if (labelAlfa) labelAlfa.textContent = 'Alfabético (Z ➔ A)';
      btnAlfa.title = "Ordenado de Z a A. Clique para voltar para A a Z";
    } else {
      btnAlfa.classList.remove('ativo');
      if (labelAlfa) labelAlfa.textContent = 'Ordem Alfabética (A-Z)';
      btnAlfa.title = "Ordenar alfabeticamente (A-Z ou Z-A)";
    }
  }

  if (btnPreco) {
    if (ordenacao === 'preco') {
      btnPreco.classList.add('ativo');
    } else {
      btnPreco.classList.remove('ativo');
    }
  }

  if (btnOriginal) {
    if (ordenacao === 'original') {
      btnOriginal.classList.add('ativo');
    } else {
      btnOriginal.classList.remove('ativo');
    }
  }
}

// Renderizar Mercados — Mercados como títulos de colunas, produtos como cards em linha
function renderizarComparadorDF() {
  const container = document.getElementById('mercados-tabela-completa');
  const badgeProdutos = document.getElementById('badge-produtos-mercados');
  const containerEconomia = document.getElementById('destaque-economia-df');

  if (!container) return;

  const chavesRedes = Object.keys(MERCADOS_DF);

  // Sem produtos
  if (AppState.listaAtiva.length === 0) {
    if (badgeProdutos) badgeProdutos.textContent = '0 itens';
    if (containerEconomia) containerEconomia.style.display = 'none';
    container.innerHTML = '<p style="color: var(--text-muted); font-size: 0.88rem; text-align: center; padding: 40px 15px; background: white; border-radius: 12px; border: 1px dashed var(--border);">Vá em <strong>Criar Lista</strong> e selecione os produtos. Eles aparecerão aqui com todas as cotações.</p>';
    return;
  }

  if (badgeProdutos) badgeProdutos.textContent = `${AppState.listaAtiva.length} itens`;

  // Calcular totais
  const totais = {};
  chavesRedes.forEach(r => { totais[r] = 0; });

  AppState.listaAtiva.forEach(item => {
    const qtde = item.qtde || 1;
    chavesRedes.forEach(r => {
      totais[r] += qtde * obterPrecoEstimadoMercado(item, r);
    });
  });

  const redesOrdenadas = [...chavesRedes].sort((a, b) => totais[a] - totais[b]);
  const campeaoId = redesOrdenadas[0];
  const maisCaroId = redesOrdenadas[redesOrdenadas.length - 1];
  const economia = totais[maisCaroId] - totais[campeaoId];

  // Ordenação dos produtos para a tabela de mercados
  let itensExibir = [...AppState.listaAtiva];
  const ordenacao = AppState.ordenacaoMercados || 'original';

  if (ordenacao === 'alfabetico_az') {
    itensExibir.sort((a, b) => (a.nome || '').localeCompare(b.nome || '', 'pt-BR', { sensitivity: 'base' }));
  } else if (ordenacao === 'alfabetico_za') {
    itensExibir.sort((a, b) => (b.nome || '').localeCompare(a.nome || '', 'pt-BR', { sensitivity: 'base' }));
  } else if (ordenacao === 'preco') {
    itensExibir.sort((a, b) => {
      const precosA = chavesRedes.map(r => obterPrecoEstimadoMercado(a, r)).filter(p => p > 0);
      const precosB = chavesRedes.map(r => obterPrecoEstimadoMercado(b, r)).filter(p => p > 0);
      const menorA = precosA.length > 0 ? Math.min(...precosA) : 999999;
      const menorB = precosB.length > 0 ? Math.min(...precosB) : 999999;
      return menorA - menorB;
    });
  }

  // Cabeçalho dos Mercados (Colunas)
  let colunasCabecalho = chavesRedes.map(r => {
    const info = MERCADOS_DF[r];
    const logo = (typeof obterLogoMercado === 'function' && obterLogoMercado(r)) || `logos/${r}.png`;
    return `
      <th class="mcol-th-rede">
        <div class="mcol-rede-header-inner">
          <img src="${logo}" class="mcol-rede-logo" onerror="this.outerHTML='<span style=\\'font-size:1.1rem\\'>${info.emoji}</span>'" alt="${info.nome}">
          <span class="mcol-rede-nome">${info.nome}</span>
        </div>
      </th>
    `;
  }).join('');

  // Coluna de Produto interativa (com ordenação A-Z / Z-A ao clicar)
  let badgeOrdemTh = 'A-Z';
  if (ordenacao === 'alfabetico_az') {
    badgeOrdemTh = 'A ➔ Z 🔽';
  } else if (ordenacao === 'alfabetico_za') {
    badgeOrdemTh = 'Z ➔ A 🔼';
  } else if (ordenacao === 'preco') {
    badgeOrdemTh = '🔥 Menor Preço';
  }

  const thProdutoHtml = `
    <th class="mcol-th-produto clicavel" onclick="alternarOrdenacaoMercados('alfabetico')" title="Clique para ordenar alfabeticamente (A-Z ou Z-A)">
      <div style="display: flex; align-items: center; justify-content: space-between; gap: 6px;">
        <span>Produto (${AppState.listaAtiva.length})</span>
        <span class="mcol-th-ordem-badge" style="font-size: 0.72rem; font-weight: 700; color: ${ordenacao.startsWith('alfabetico') ? 'var(--primary)' : 'var(--text-muted)'}; background: ${ordenacao.startsWith('alfabetico') ? '#EEF2FF' : '#F1F5F9'}; padding: 2px 6px; border-radius: 6px; border: 1px solid ${ordenacao.startsWith('alfabetico') ? '#C7D2FE' : 'transparent'};">${badgeOrdemTh}</span>
      </div>
    </th>
  `;

    const nomesResumidosVistos = new Set();
    itensExibir.forEach(item => {
      let nomeExibicao = (typeof obterNomeResumido === 'function') ? obterNomeResumido(item.nome) : item.nome;
      if (AppState.modoResumido) {
        const chaveDeduplicacao = nomeExibicao.toLowerCase().trim();
        if (nomesResumidosVistos.has(chaveDeduplicacao)) {
          return; // Deduplica variações no modo resumido
        }
        nomesResumidosVistos.add(chaveDeduplicacao);
      }

      const iconeSvg = (typeof obterIcone2D === 'function') ? obterIcone2D(item.nome, item.icone) : '';
      const qtde = item.qtde || 1;

      const precos = {};
      const precosValidos = [];
      chavesRedes.forEach(r => {
        const p = obterPrecoEstimadoMercado(item, r);
        precos[r] = p;
        if (p > 0) precosValidos.push(p);
      });

      const menorPreco = precosValidos.length > 0 ? Math.min(...precosValidos) : -1;
      const melhorRede = menorPreco > 0 ? chavesRedes.find(r => precos[r] === menorPreco) : null;

      let celulasPrecos = chavesRedes.map(r => {
        const p = precos[r];
        const isMenor = p > 0 && p === menorPreco;

        let diffHtml = '';
        if (p > 0 && !isMenor && menorPreco > 0) {
          const diffPct = ((p - menorPreco) / menorPreco) * 100;
          const pctTxt = diffPct < 1 ? `+${diffPct.toFixed(1).replace('.', ',')}%` : `+${Math.round(diffPct)}%`;
          diffHtml = `<span class="mcol-tag-diff">${pctTxt}</span>`;
        } else if (isMenor) {
          diffHtml = `<span class="mcol-tag-menor">✓ Menor</span>`;
        }

        const precoTxt = p > 0 ? formatarMoeda(p) : '<span class="mcol-a-cotar">—</span>';

        return `
          <td class="mcol-td-preco ${isMenor ? 'mcol-td-menor-bg' : ''}">
            <div class="mcol-preco-linha-box">
              <span class="mcol-valor ${isMenor ? 'mcol-valor-menor' : ''}">${precoTxt}</span>
              ${diffHtml}
            </div>
          </td>
        `;
      }).join('');

      linhasProdutos += `
        <tr class="mcol-tr-item">
          <td class="mcol-td-qtde">
            <div class="contador-qtde-tabela">
              <button class="btn-step-tabela" onclick="alterarQuantidade('${item.id}', -1)" title="Diminuir">-</button>
              <input type="number" min="1" class="input-qtde-tabela" value="${qtde}" onchange="definirQuantidadeDireta('${item.id}', this.value)" title="Editar quantidade" />
              <button class="btn-step-tabela" onclick="alterarQuantidade('${item.id}', 1)" title="Aumentar">+</button>
            </div>
          </td>
          <td class="mcol-td-produto">
            <div class="mcol-prod-card-cell">
              <div class="mcol-prod-icone">${iconeSvg}</div>
              <div class="mcol-prod-textos">
                <span class="mcol-prod-nome" title="${item.nome}">${nomeExibicao}</span>
                ${item.marca ? `<span class="mcol-prod-marca">${item.marca}</span>` : ''}
              </div>
            </div>
          </td>
          ${celulasPrecos}
        </tr>
      `;
    });

  // Linha de Totais (Rodapé da Tabela)
  let celulasTotais = chavesRedes.map(r => {
    const isCampeao = r === campeaoId;
    return `
      <td class="mcol-td-total ${isCampeao ? 'mcol-td-total-campeao' : ''}">
        <div class="mcol-total-box">
          <span class="mcol-total-valor">${formatarMoeda(totais[r])}</span>
          ${isCampeao ? '<span class="mcol-campeao-tag">⭐ CAMPEÃO</span>' : ''}
        </div>
      </td>
    `;
  }).join('');

  container.innerHTML = `
    <div class="mcol-tabela-scroll">
      <table class="mcol-tabela-moderna">
        <thead>
          <tr>
            <th class="mcol-th-qtde">Qtde</th>
            ${thProdutoHtml}
            ${colunasCabecalho}
          </tr>
        </thead>
        <tbody>
          ${linhasProdutos}
        </tbody>
        <tfoot>
          <tr class="mcol-tr-totais">
            <td class="mcol-td-qtde-total"></td>
            <td class="mcol-td-totais-label">
              <div style="font-weight: 800; font-size: 0.92rem;">TOTAL ESTIMADO</div>
              <small style="color: var(--text-muted); font-size: 0.72rem;">Soma dos itens escolhidos</small>
            </td>
            ${celulasTotais}
          </tr>
        </tfoot>
      </table>
    </div>
  `;

  // Atualiza botões de ordenação da barra superior de mercados
  atualizarBotoesOrdenacaoMercados();
}

// =========================================================================
// SISTEMA DE PRESETS / MINHA LISTA PRÉ-MONTADA
// =========================================================================

const PRESETS_LISTA = [
  {
    id: 'basica_mes',
    nome: 'Compra Básica do Mês',
    descricao: 'Arroz, feijão, óleo, café, carnes, leite, ovos, higiene e limpeza.',
    icone: '🛒',
    ids: [
      'b_arroz_5kg', 'b_feijao_car', 'b_oleo_soja', 'b_acucar_cris', 'b_cafe', 'b_sal_ref', 'b_macarrao_esp',
      'l_leite_int', 'l_ovos_30', 'l_manteiga', 'l_mussarela',
      'c_patinho', 'f_sassami', 'c_calabresa',
      'h_batata', 'h_cebola_br', 'h_alho', 'h_tomate_ita', 'h_banana_prata',
      'limp_detergente', 'limp_sabao', 'limp_amaciante', 'limp_qboa', 'limp_desinfet',
      'hig_papel_dup', 'hig_creme_dent', 'hig_sab_barra'
    ]
  },
  {
    id: 'hortifruti_semana',
    nome: 'Hortifrúti Fresco da Semana',
    descricao: 'Frutas selecionadas, verduras hidropônicas, legumes e ovos.',
    icone: '🥬',
    ids: [
      'h_banana_prata', 'h_maca_gala', 'h_laranja', 'h_limao', 'h_mamao', 'h_melancia', 'h_uva',
      'h_tomate_ita', 'h_cebola_br', 'h_alho', 'h_batata', 'h_cenoura', 'h_abobrinha', 'h_chuchu',
      'h_alface_cresp', 'h_couve', 'h_rucula', 'h_cheiro_verde', 'l_ovos_30'
    ]
  },
  {
    id: 'churrasco_fds',
    nome: 'Churrasco & Fim de Semana',
    descricao: 'Picanha, alcatra, linguiça toscana, asinha, carvão, sal grosso e petiscos.',
    icone: '🥩',
    ids: [
      'c_picanha', 'c_alcatra', 'c_toscana', 'c_costela', 'f_asinha', 'f_coracao',
      'b_sal_grosso', 'b_farinha_mand', 'l_mussarela', 'h_limao', 'h_cebola_br', 'h_tomate_sal',
      'limp_saco_lixo', 'limp_papel_toalha'
    ]
  },
  {
    id: 'limpeza_pesada',
    nome: 'Faxina & Limpeza Completa',
    descricao: 'Detergente, sabão em pó, amaciante, Qboa, desinfetante, álcool e esponjas.',
    icone: '🧹',
    ids: [
      'limp_detergente', 'limp_sabao', 'limp_amaciante', 'limp_qboa', 'limp_desinfet',
      'limp_veja', 'limp_alcool', 'limp_esponja', 'limp_bombril', 'limp_saco_lixo', 'limp_papel_toalha',
      'hig_papel_dup'
    ]
  },
  {
    id: 'cafe_lanches',
    nome: 'Café da Manhã & Lanches',
    descricao: 'Café, leite, pães, manteiga, mussarela, presunto, requeijão e biscoitos.',
    icone: '🍞',
    ids: [
      'b_cafe', 'b_acucar_ref', 'l_leite_int', 'pad_pao_forma', 'pad_pao_queijo',
      'l_manteiga', 'l_mussarela', 'l_presunto', 'l_requeijao', 'l_iogurte',
      'pad_biscoito_rech', 'pad_biscoito_sal', 'pad_torrada', 'h_banana_prata'
    ]
  }
];

let presetAbertoDetalhesId = null;

// Sincroniza eventuais edições salvas na nuvem nos presets padrão
function sincronizarPresetsPadraoComEdicoesNuvem() {
  if (!AppState.presetsEditadosNuvem || typeof AppState.presetsEditadosNuvem !== 'object') return;
  PRESETS_LISTA.forEach(p => {
    const idsEditados = AppState.presetsEditadosNuvem[p.id];
    if (Array.isArray(idsEditados)) {
      p.ids = [...idsEditados];
    }
  });
}

// Empacota a lista atualmente escolhida (produtos selecionados, quantidades, marcas e itens customizados)
function obterDadosListaEscolhidaAtual() {
  const itensMarcados = (AppState.catalogo || []).filter(p => !!p.selecionado);
  const ids = itensMarcados.map(p => p.id);
  const itensDetalhes = {};
  const itensCustom = [];

  itensMarcados.forEach(p => {
    itensDetalhes[p.id] = {
      qtde: p.qtde || 1,
      marca: p.marca || null
    };
    const ehPadrao = CATALOGO_PADRAO_EXPANDIDO.some(cp => cp.id === p.id);
    if (!ehPadrao) {
      itensCustom.push({
        id: p.id,
        nome: p.nome,
        categoria: p.categoria || 'Geral',
        icone: p.icone || 'diversos',
        precoMedioDF: p.precoMedioDF || p.preco || 0,
        ultimoPreco: p.ultimoPreco || p.preco || 0
      });
    }
  });

  const agora = new Date();
  const dataFormatada = agora.toLocaleDateString('pt-BR') + ' às ' + agora.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });

  return {
    data: dataFormatada,
    timestamp: Date.now(),
    autor: AppState.usuarioAtivo || 'Irandy',
    ids,
    itensDetalhes,
    itensCustom
  };
}

// Sincroniza imediatamente com a Nuvem Firebase
function forcarSincronizacaoImediataNuvem() {
  salvarEstado(true);
  if (typeof timeoutSincronizacao !== 'undefined' && timeoutSincronizacao) {
    clearTimeout(timeoutSincronizacao);
    timeoutSincronizacao = null;
  }
  if (typeof FirebaseSync !== 'undefined' && FirebaseSync.estaConectado) {
    FirebaseSync.sincronizarComNuvem({
      catalogo: AppState.catalogo,
      listaAtiva: AppState.listaAtiva,
      historico: AppState.historico,
      usuarios: AppState.usuarios || [],
      solicitacoesAcesso: AppState.solicitacoesAcesso || [],
      itensExcluidos: AppState.itensExcluidos || [],
      meuPreset: AppState.meuPreset || null,
      listasSalvasNuvem: AppState.listasSalvasNuvem || [],
      presetsEditadosNuvem: AppState.presetsEditadosNuvem || {},
      mercadoReferencia: AppState.mercadoReferencia || 'nenhum',
      cotacaoAtiva: AppState.cotacaoAtiva !== false,
      modoNoMercado: !!AppState.modoNoMercado,
      modoResumido: !!AppState.modoResumido,
      ultimoEvento: AppState.ultimoEvento || null
    });
  }
}

// Retorna todos os produtos atualmente visíveis em Montar Lista (catálogo limpo, excluindo lixeira e respeitando modo resumido)
function obterItensVisiveisMontarLista() {
  const setExcluidos = new Set((AppState.itensExcluidos || []).map(n => String(n).toLowerCase().trim()));
  const naoExcluidos = (AppState.catalogo || []).filter(p => p && !setExcluidos.has((p.nome || '').toLowerCase().trim()));

  if (!AppState.modoResumido) {
    return naoExcluidos;
  }

  // Deduplica por categoria + nome resumido exatamente como renderizarDespensa()
  const grupos = {};
  naoExcluidos.forEach(item => {
    const cat = item.categoria || 'Diversos';
    if (!grupos[cat]) grupos[cat] = [];
    grupos[cat].push(item);
  });

  const visiveis = [];
  Object.values(grupos).forEach(listaCat => {
    const ordenados = ordemAlfabeticaDespensa
      ? [...listaCat].sort((a, b) => (a.nome || '').localeCompare(b.nome || '', 'pt-BR', { sensitivity: 'base' }))
      : listaCat;
    const vistos = new Set();
    ordenados.forEach(prod => {
      const nomeExib = (typeof obterNomeResumido === 'function') ? obterNomeResumido(prod.nome) : prod.nome;
      const chave = (nomeExib || '').toLowerCase().trim();
      if (vistos.has(chave)) return;
      vistos.add(chave);
      visiveis.push(prod);
    });
  });

  return visiveis;
}

function atualizarContadorCatalogoLimpoDespensa() {
  const qtd = obterItensVisiveisMontarLista().length;
  const txtTopo = document.getElementById('despensa-qtd-catalogo-limpo');
  if (txtTopo) {
    txtTopo.textContent = `📋 ${qtd} ${qtd === 1 ? 'produto' : 'produtos'} em Montar Lista`;
  }
  const badgeModal = document.getElementById('badge-catalogo-limpo-qtd');
  if (badgeModal) {
    badgeModal.textContent = `${qtd} ${qtd === 1 ? 'produto' : 'produtos'}`;
  }
}

// Empacota o catálogo limpo atual de Montar Lista (todos os produtos visíveis + favoritos, marcas e snapshot)
function obterDadosCatalogoMontarAtual() {
  const itensVisiveis = obterItensVisiveisMontarLista();
  const ids = itensVisiveis.map(p => p.id);
  const itensDetalhes = {};
  const itensCustom = [];
  const itensSnapshot = [];

  itensVisiveis.forEach(p => {
    itensDetalhes[p.id] = {
      qtde: p.qtde || 1,
      marca: p.marca || null,
      favorito: !!p.favorito
    };
    const snap = {
      id: p.id,
      nome: p.nome,
      categoria: p.categoria || 'Diversos',
      icone: p.icone || 'diversos',
      precoMedioDF: p.precoMedioDF || p.preco || 0,
      ultimoPreco: p.ultimoPreco || p.preco || 0,
      qtde: p.qtde || 1,
      marca: p.marca || null,
      favorito: !!p.favorito
    };
    itensSnapshot.push(snap);

    const ehPadrao = CATALOGO_PADRAO_EXPANDIDO.some(cp => cp.id === p.id);
    if (!ehPadrao) {
      itensCustom.push(snap);
    }
  });

  const agora = new Date();
  const dataFormatada = agora.toLocaleDateString('pt-BR') + ' às ' + agora.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });

  return {
    data: dataFormatada,
    timestamp: Date.now(),
    autor: AppState.usuarioAtivo || 'Irandy',
    ids,
    itensDetalhes,
    itensCustom,
    itensSnapshot,
    itensExcluidosSnapshot: [...(AppState.itensExcluidos || [])]
  };
}

// Salvar o catálogo limpo de Montar Lista como lista nomeada na Nuvem (ex: "Lista padrão")
function salvarCatalogoMontarListaNuvem() {
  const dados = obterDadosCatalogoMontarAtual();
  if (!dados.ids || dados.ids.length === 0) {
    alert('⚠️ Não há produtos visíveis em Montar Lista para gravar.');
    return;
  }

  const inputNome = document.getElementById('input-nome-catalogo-montar');
  let nomeLista = inputNome ? inputNome.value.trim() : '';
  if (!nomeLista) {
    nomeLista = 'Lista padrão';
  }

  if (!Array.isArray(AppState.listasSalvasNuvem)) AppState.listasSalvasNuvem = [];

  const nomeNorm = nomeLista.toLowerCase();
  const existenteIdx = AppState.listasSalvasNuvem.findIndex(
    l => l && l.tipo === 'catalogo_montar' && (l.nome || '').trim().toLowerCase() === nomeNorm
  );

  let foiAtualizacao = false;
  if (existenteIdx >= 0) {
    const idAnterior = AppState.listasSalvasNuvem[existenteIdx].id;
    AppState.listasSalvasNuvem[existenteIdx] = {
      id: idAnterior,
      tipo: 'catalogo_montar',
      nome: nomeLista,
      icone: '📋',
      ...dados
    };
    foiAtualizacao = true;
  } else {
    AppState.listasSalvasNuvem.unshift({
      id: 'nuvem_catalogo_' + Date.now(),
      tipo: 'catalogo_montar',
      nome: nomeLista,
      icone: '📋',
      ...dados
    });
  }

  localStorage.setItem('listas_salvas_nuvem_v1', JSON.stringify(AppState.listasSalvasNuvem));
  forcarSincronizacaoImediataNuvem();
  renderizarListasSalvasNuvem();
  atualizarContadorCatalogoLimpoDespensa();

  const btn = document.getElementById('btn-salvar-catalogo-montar');
  if (btn) {
    const htmlOrig = btn.innerHTML;
    btn.innerHTML = foiAtualizacao ? `✓ Atualizada (${dados.ids.length})!` : `✓ Gravada (${dados.ids.length})!`;
    btn.classList.add('gravado-sucesso');
    setTimeout(() => {
      btn.innerHTML = htmlOrig;
      btn.classList.remove('gravado-sucesso');
    }, 2400);
  }

  mostrarNotificacaoToast(
    foiAtualizacao
      ? `☁️ "${nomeLista}" atualizada na nuvem com ${dados.ids.length} produtos!`
      : `☁️ "${nomeLista}" gravada na nuvem com ${dados.ids.length} produtos!`
  );
}

// Restaura o catálogo de Montar Lista a partir de uma lista de catálogo salva na nuvem (ex: "Lista padrão")
function restaurarCatalogoDeListaSalva(listaId) {
  const lista = (AppState.listasSalvasNuvem || []).find(l => l.id === listaId);
  if (!lista || !Array.isArray(lista.ids) || lista.ids.length === 0) {
    alert('⚠️ Lista salva vazia ou não encontrada.');
    return;
  }

  const mapaAtual = new Map();
  (AppState.catalogo || []).forEach(c => {
    if (c && c.id) mapaAtual.set(String(c.id), c);
  });

  const mapaPadrao = new Map();
  CATALOGO_PADRAO_EXPANDIDO.forEach(p => {
    if (p && p.id) mapaPadrao.set(String(p.id), p);
  });

  const mapaSnap = new Map();
  (lista.itensSnapshot || []).forEach(s => {
    if (s && s.id) mapaSnap.set(String(s.id), s);
  });
  (lista.itensCustom || []).forEach(s => {
    if (s && s.id && !mapaSnap.has(String(s.id))) mapaSnap.set(String(s.id), s);
  });

  const detalhes = lista.itensDetalhes || {};
  const novoCatalogo = [];
  const idsAdicionados = new Set();

  lista.ids.forEach(rawId => {
    const idStr = String(rawId);
    if (idsAdicionados.has(idStr)) return;

    const atual = mapaAtual.get(idStr);
    const snap = mapaSnap.get(idStr);
    const padrao = mapaPadrao.get(idStr);
    const base = atual || snap || padrao;
    if (!base) return;

    const det = detalhes[rawId] || detalhes[idStr] || {};
    const itemRestaurado = {
      ...(padrao || {}),
      ...(snap || {}),
      ...(atual || {}),
      id: base.id,
      nome: (snap && snap.nome) || base.nome,
      categoria: (snap && snap.categoria) || base.categoria || 'Diversos',
      icone: (snap && snap.icone) || base.icone || 'diversos',
      qtde: det.qtde || (atual && atual.qtde) || (snap && snap.qtde) || 1,
      marca: det.marca !== undefined ? det.marca : (atual ? atual.marca : (snap ? snap.marca : null)),
      favorito: det.favorito !== undefined ? !!det.favorito : !!(atual ? atual.favorito : (snap && snap.favorito)),
      selecionado: atual ? !!atual.selecionado : false,
      comprado: atual ? !!atual.comprado : false
    };

    novoCatalogo.push(itemRestaurado);
    idsAdicionados.add(idStr);
  });

  const nomesMantidos = new Set(novoCatalogo.map(c => (c.nome || '').toLowerCase().trim()));
  const novosExcluidos = new Set();

  CATALOGO_PADRAO_EXPANDIDO.forEach(itemPadrao => {
    const nomeNorm = (itemPadrao.nome || '').toLowerCase().trim();
    if (nomeNorm && !nomesMantidos.has(nomeNorm)) {
      novosExcluidos.add(nomeNorm);
    }
  });
  (lista.itensExcluidosSnapshot || []).forEach(nome => {
    const nomeNorm = String(nome || '').toLowerCase().trim();
    if (nomeNorm && !nomesMantidos.has(nomeNorm)) {
      novosExcluidos.add(nomeNorm);
    }
  });

  AppState.catalogo = novoCatalogo;
  AppState.itensExcluidos = Array.from(novosExcluidos);

  sincronizarListaAtivaComCatalogo();
  forcarSincronizacaoImediataNuvem();
  renderizarTudo();
  if (typeof atualizarBadgeItensExcluidosHeader === 'function') {
    atualizarBadgeItensExcluidosHeader();
  }
  atualizarContadorSidebarMontar();
  atualizarContadorCatalogoLimpoDespensa();
  fecharModalPresetsCompleto();

  mostrarNotificacaoToast(`☁️ Montar Lista restaurado para "${lista.nome}" (${novoCatalogo.length} produtos)!`);
}

// Renderiza os cards das listas personalizadas gravadas na nuvem pelo usuário
function renderizarListasSalvasNuvem() {
  const bloco = document.getElementById('bloco-minhas-listas-nuvem');
  const container = document.getElementById('container-listas-salvas-nuvem');
  if (!bloco || !container) return;

  const listas = Array.isArray(AppState.listasSalvasNuvem) ? AppState.listasSalvasNuvem : [];
  if (listas.length === 0) {
    bloco.style.display = 'none';
    container.innerHTML = '';
    return;
  }

  bloco.style.display = 'block';
  let html = '';
  listas.forEach(lista => {
    const qtdItens = Array.isArray(lista.ids) ? lista.ids.length : 0;
    const dataTxt = lista.data ? ` • ${lista.data}` : '';
    const ehCatalogoMontar = lista.tipo === 'catalogo_montar';
    const iconeCard = ehCatalogoMontar ? '📋' : '☁️';
    const subtituloTxt = ehCatalogoMontar
      ? `Catálogo Montar Lista${dataTxt}`
      : `Gravada na nuvem${dataTxt}`;

    html += `
      <div class="card-preset-item card-preset-nuvem-salva ${ehCatalogoMontar ? 'card-preset-catalogo-montar' : ''}" id="card-preset-box-${lista.id}">
        <div class="card-preset-topo">
          <div class="card-preset-icone">${iconeCard}</div>
          <div style="flex: 1; min-width: 0;">
            <h4 class="card-preset-titulo">${escapeHtml(lista.nome || 'Minha Lista Salva')}</h4>
            <div class="card-preset-sub-nuvem ${ehCatalogoMontar ? 'sub-catalogo' : ''}">${escapeHtml(subtituloTxt)}</div>
          </div>
          <button type="button" class="btn-excluir-lista-nuvem" onclick="excluirListaSalvaNuvem('${lista.id}', event)" title="Excluir esta lista da nuvem">🗑️</button>
        </div>
        <div class="card-preset-rodape">
          <button id="btn-toggle-preset-${lista.id}" class="btn-ver-itens-preset" onclick="alternarDetalhesItensPreset('${lista.id}')" title="Clique para ver ou editar os ${qtdItens} produtos desta lista">
            📋 ${qtdItens} produtos <span>▸</span>
          </button>
          <div class="card-preset-acoes">
            ${ehCatalogoMontar ? `
              <button class="btn-preset-restaurar-catalogo" onclick="restaurarCatalogoDeListaSalva('${lista.id}')" title="Restaurar Montar Lista com exatamente estes produtos">
                🔄 Restaurar Catálogo
              </button>
              <button class="btn-preset-substituir" onclick="aplicarPreset('${lista.id}', 'substituir')" title="Marcar todos os itens desta lista para comprar">
                ✓ Comprar Todos
              </button>
            ` : `
              <button class="btn-preset-adicionar" onclick="aplicarPreset('${lista.id}', 'adicionar')" title="Somar estes itens mantendo os atuais">
                + Somar
              </button>
              <button class="btn-preset-substituir" onclick="aplicarPreset('${lista.id}', 'substituir')" title="Substituir toda a lista por esta lista da nuvem">
                ✓ Aplicar Lista
              </button>
            `}
          </div>
        </div>
      </div>
    `;
  });
  container.innerHTML = html;
}

// Abrir Modal de Presets e renderizar os cards
function abrirModalPresets(focarCatalogo = false) {
  const modal = document.getElementById('modal-presets-lista');
  const container = document.getElementById('container-lista-presets');
  if (!modal || !container) return;

  // No celular, fecha a slidebar se estiver aberta ao abrir Lista Rápida
  if (window.innerWidth <= 820) {
    alternarSidebar(false);
  }

  marcarBotaoNavegacaoExclusivo(AppState.abaAtiva || 'despensa');

  sincronizarPresetsPadraoComEdicoesNuvem();
  fecharDetalhesPreset();
  atualizarStatusMeuPreset();
  atualizarContadorCatalogoLimpoDespensa();
  renderizarListasSalvasNuvem();

  let html = '';
  PRESETS_LISTA.forEach(preset => {
    const qtdItens = preset.ids.length;
    html += `
      <div class="card-preset-item" id="card-preset-box-${preset.id}">
        <div class="card-preset-topo">
          <div class="card-preset-icone">${preset.icone}</div>
          <h4 class="card-preset-titulo">${preset.nome}</h4>
        </div>
        <div class="card-preset-rodape">
          <button id="btn-toggle-preset-${preset.id}" class="btn-ver-itens-preset" onclick="alternarDetalhesItensPreset('${preset.id}')" title="Clique para ver os ${qtdItens} produtos deste preset">
            📋 ${qtdItens} produtos <span>▸</span>
          </button>
          <div class="card-preset-acoes">
            <button class="btn-preset-adicionar" onclick="aplicarPreset('${preset.id}', 'adicionar')" title="Adicionar estes itens mantendo os atuais">
              + Somar
            </button>
            <button class="btn-preset-substituir" onclick="aplicarPreset('${preset.id}', 'substituir')" title="Substituir toda a lista por este preset">
              ✓ Aplicar Preset
            </button>
          </div>
        </div>
      </div>
    `;
  });

  container.innerHTML = html;
  modal.style.display = 'flex';

  if (focarCatalogo) {
    const scrollBody = modal.querySelector('.modal-presets-body-scroll');
    if (scrollBody) scrollBody.scrollTop = 0;
    const inputCat = document.getElementById('input-nome-catalogo-montar');
    if (inputCat) {
      setTimeout(() => {
        inputCat.focus();
        inputCat.select();
      }, 60);
    }
  }
}

// Alterna abrir/fechar o modal lateral de itens
function alternarDetalhesItensPreset(presetId) {
  const drawer = document.getElementById('modal-presets-lado-direito');
  if (!drawer) return;

  if (presetAbertoDetalhesId === presetId && drawer.style.display !== 'none') {
    fecharDetalhesPreset();
    return;
  }

  abrirDetalhesItensPreset(presetId);
}

let timerInatividadeBuscaDrawer = null;

// Abre o modal lateral à direita com a lista completa de produtos
function abrirDetalhesItensPreset(presetId) {
  const drawer = document.getElementById('modal-presets-lado-direito');
  if (!drawer) return;

  presetAbertoDetalhesId = presetId;

  // Limpa campo de pesquisa e botão limpar
  const containerBusca = document.querySelector('.drawer-busca-container');
  const inputBusca = document.getElementById('input-busca-drawer-preset');
  const btnLimpar = document.getElementById('btn-limpar-busca-drawer');
  if (containerBusca) containerBusca.classList.remove('digitando-ativo');
  if (inputBusca) {
    inputBusca.classList.remove('digitando-ativo');
    inputBusca.value = '';
  }
  if (btnLimpar) btnLimpar.style.display = 'none';
  if (timerInatividadeBuscaDrawer) {
    clearTimeout(timerInatividadeBuscaDrawer);
    timerInatividadeBuscaDrawer = null;
  }

  // Remove destaque anterior e adiciona no botão clicado
  document.querySelectorAll('.btn-ver-itens-preset').forEach(b => b.classList.remove('ativo'));
  const btnAtual = document.getElementById(`btn-toggle-preset-${presetId}`);
  if (btnAtual) btnAtual.classList.add('ativo');

  renderizarItensDrawerPreset(presetId, '');
  drawer.style.display = 'flex';
}

let ordemAlfabeticaDrawer = true;

function alternarOrdemAlfabeticaDrawer() {
  ordemAlfabeticaDrawer = !ordemAlfabeticaDrawer;
  const btn = document.getElementById('btn-ordem-alfabetica-drawer');
  if (btn) {
    btn.classList.toggle('ativo', ordemAlfabeticaDrawer);
  }
  const inputBusca = document.getElementById('input-busca-drawer-preset');
  const termo = inputBusca ? inputBusca.value : '';
  if (presetAbertoDetalhesId) {
    renderizarItensDrawerPreset(presetAbertoDetalhesId, termo);
  }
  mostrarNotificacaoToast(ordemAlfabeticaDrawer ? "🔤 Catálogo ordenado de A a Z" : "📋 Ordem original do catálogo");
}

// Obtém o objeto de preset (seja meu_preset, lista salva na nuvem ou preset padrão)
function obterObjetoPresetPorId(presetId) {
  if (presetId === 'meu_preset') {
    if (!AppState.meuPreset) {
      const salvoStr = localStorage.getItem('meu_preset_usuario_v1');
      if (salvoStr) {
        try { AppState.meuPreset = JSON.parse(salvoStr); } catch (e) {}
      }
    }
    return {
      id: 'meu_preset',
      nome: 'Minha Lista Escolhida (Nuvem)',
      icone: '☁️',
      ids: (AppState.meuPreset && Array.isArray(AppState.meuPreset.ids)) ? AppState.meuPreset.ids : []
    };
  }
  const listaNuvem = (AppState.listasSalvasNuvem || []).find(l => l.id === presetId);
  if (listaNuvem) {
    return listaNuvem;
  }
  return PRESETS_LISTA.find(p => p.id === presetId) || null;
}

// Renderiza a lista de itens do 2º modal (Gaveta Direita) com suporte a busca geral e exclusão
function renderizarItensDrawerPreset(presetId, termoBusca = '') {
  const objPreset = obterObjetoPresetPorId(presetId);
  const titulo = objPreset ? objPreset.nome : 'Itens do Preset';
  const icone = objPreset ? (objPreset.icone || '📋') : '📋';
  const itemIds = (objPreset && Array.isArray(objPreset.ids)) ? objPreset.ids : [];

  const iconeEl = document.getElementById('drawer-icone');
  const tituloEl = document.getElementById('drawer-titulo');
  const subtituloEl = document.getElementById('drawer-subtitulo');
  if (iconeEl) iconeEl.textContent = icone;
  if (tituloEl) tituloEl.textContent = titulo;
  if (subtituloEl) subtituloEl.textContent = `${itemIds.length} produtos`;

  const containerLista = document.getElementById('drawer-lista-itens');
  if (!containerLista) return;

  const termoNormalizado = (termoBusca || '').trim().toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");

  let htmlItens = '';
  let totalEstimado = 0;
  let itensRenderizados = 0;

  // 1. Renderiza itens já pertencentes ao preset
  let itensDoPreset = [];
  itemIds.forEach(id => {
    const itemCat = (AppState.catalogo && AppState.catalogo.find(p => p.id === id)) || 
                    CATALOGO_PADRAO_EXPANDIDO.find(p => p.id === id);
    if (itemCat) {
      itensDoPreset.push(itemCat);
    }
  });

  if (ordemAlfabeticaDrawer) {
    itensDoPreset.sort((a, b) => (a.nome || '').localeCompare(b.nome || '', 'pt-BR', { sensitivity: 'base' }));
  }

  itensDoPreset.forEach(itemCat => {
    const id = itemCat.id;
    const precoUnit = itemCat.precoMedioDF || itemCat.ultimoPreco || 0;
    totalEstimado += precoUnit;

    const nomeNorm = (itemCat.nome || '').toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
    const catNorm = (itemCat.categoria || '').toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");

    // Filtro de busca se houver termo
    if (termoNormalizado && !nomeNorm.includes(termoNormalizado) && !catNorm.includes(termoNormalizado)) {
      return;
    }

    itensRenderizados++;
    const chaveIcone = itemCat.icone || detectarChaveIcone(itemCat.nome);
    const iconeSvg = obterIcone2D(itemCat.nome, chaveIcone);
    const precoFormatado = precoUnit > 0 ? formatarMoeda(precoUnit) : '—';

    htmlItens += `
      <div class="drawer-item-row">
        <div class="drawer-item-icone">${iconeSvg}</div>
        <div class="drawer-item-info">
          <div class="drawer-item-nome" title="${itemCat.nome}">${obterNomeResumido(itemCat.nome)}</div>
          <div class="drawer-item-cat">${itemCat.categoria || 'Geral'}</div>
        </div>
        <div class="drawer-item-preco">${precoFormatado}</div>
        <button class="btn-drawer-remover" onclick="removerItemDoPreset('${presetId}', '${id}', event)" title="Excluir item deste preset">🗑️</button>
      </div>
    `;
  });

  // 2. Busca no catálogo geral se o usuário digitou pesquisa (a partir de 1 caractere)
  if (termoNormalizado.length >= 1) {
    const idSetPreset = new Set(itemIds);
    const todosDoCatalogo = [...(AppState.catalogo || []), ...CATALOGO_PADRAO_EXPANDIDO];
    const vistos = new Set();
    const sugestoesGerais = [];

    todosDoCatalogo.forEach(item => {
      if (!item || !item.id || idSetPreset.has(item.id) || vistos.has(item.id)) return;
      vistos.add(item.id);

      const nNorm = (item.nome || '').toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
      const cNorm = (item.categoria || '').toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");

      if (nNorm.includes(termoNormalizado) || cNorm.includes(termoNormalizado)) {
        sugestoesGerais.push(item);
      }
    });

    if (ordemAlfabeticaDrawer) {
      sugestoesGerais.sort((a, b) => (a.nome || '').localeCompare(b.nome || '', 'pt-BR', { sensitivity: 'base' }));
    }

    if (sugestoesGerais.length > 0) {
      htmlItens += `
        <div class="drawer-secao-geral-rotulo">
          🔍 Catálogo Geral (Clique para adicionar ao Preset)
        </div>
      `;

      sugestoesGerais.slice(0, 25).forEach(catItem => {
        const precoUnit = catItem.precoMedioDF || catItem.ultimoPreco || 0;
        const chaveIcone = catItem.icone || detectarChaveIcone(catItem.nome);
        const iconeSvg = obterIcone2D(catItem.nome, chaveIcone);
        const precoFormatado = precoUnit > 0 ? formatarMoeda(precoUnit) : 'R$ --';

        htmlItens += `
          <div class="drawer-item-row sugestao-geral">
            <div class="drawer-item-icone">${iconeSvg}</div>
            <div class="drawer-item-info">
              <div class="drawer-item-nome" title="${catItem.nome}">${obterNomeResumido(catItem.nome)}</div>
              <div class="drawer-item-cat">${catItem.categoria || 'Geral'}</div>
            </div>
            <div class="drawer-item-preco">${precoFormatado}</div>
            <button class="btn-drawer-adicionar-item" onclick="adicionarItemAoPreset('${presetId}', '${catItem.id}', event)" title="Adicionar este item ao preset">+ Adicionar</button>
          </div>
        `;
      });
    }
  }

  if (itensRenderizados === 0 && (!termoNormalizado || !htmlItens)) {
    if (termoNormalizado) {
      htmlItens = `<div style="text-align: center; color: #94A3B8; padding: 25px 10px; font-size: 0.85rem;">Nenhum produto correspondente a "${termoBusca}".</div>`;
    } else {
      htmlItens = `<div style="text-align: center; color: #94A3B8; padding: 25px 10px; font-size: 0.85rem;">Nenhum item nesta lista. Digite acima para pesquisar e adicionar produtos do catálogo!</div>`;
    }
  }

  containerLista.innerHTML = htmlItens;

  const estimativaEl = document.getElementById('drawer-estimativa-valor');
  if (estimativaEl) {
    estimativaEl.textContent = formatarMoeda(totalEstimado);
  }

  // Configura os botões de ação do rodapé da gaveta
  const btnSomar = document.getElementById('btn-drawer-somar');
  const btnAplicar = document.getElementById('btn-drawer-aplicar');
  if (btnSomar && btnAplicar) {
    if (presetId === 'meu_preset') {
      btnSomar.onclick = () => { aplicarMeuPreset('adicionar'); fecharModalPresetsCompleto(); };
      btnAplicar.onclick = () => { aplicarMeuPreset('substituir'); fecharModalPresetsCompleto(); };
    } else {
      btnSomar.onclick = () => { aplicarPreset(presetId, 'adicionar'); fecharModalPresetsCompleto(); };
      btnAplicar.onclick = () => { aplicarPreset(presetId, 'substituir'); fecharModalPresetsCompleto(); };
    }
  }
}

// Filtrar itens na busca do 2º modal em tempo real com efeito visual
function filtrarItensDrawerPreset(termo) {
  if (!presetAbertoDetalhesId) return;
  const containerBusca = document.querySelector('.drawer-busca-container');
  const inputBusca = document.getElementById('input-busca-drawer-preset');
  const btnLimpar = document.getElementById('btn-limpar-busca-drawer');

  if (timerInatividadeBuscaDrawer) {
    clearTimeout(timerInatividadeBuscaDrawer);
    timerInatividadeBuscaDrawer = null;
  }

  const termoLimpo = (termo || '').trim();

  if (termoLimpo.length > 0) {
    if (containerBusca) containerBusca.classList.add('digitando-ativo');
    if (inputBusca) inputBusca.classList.add('digitando-ativo');
    if (btnLimpar) btnLimpar.style.display = 'block';

    // Usa o tempo configurado no slider de Configurações (ou sem timer se "Até ESC/Fechar")
    const tempoMs = obterTempoExibicaoPesquisaMs();
    if (tempoMs > 0) {
      timerInatividadeBuscaDrawer = setTimeout(() => {
        limparBuscaDrawerPreset();
      }, tempoMs);
    }
  } else {
    if (containerBusca) containerBusca.classList.remove('digitando-ativo');
    if (inputBusca) inputBusca.classList.remove('digitando-ativo');
    if (btnLimpar) btnLimpar.style.display = 'none';
  }

  renderizarItensDrawerPreset(presetAbertoDetalhesId, termo);
}

// Limpar busca do 2º modal
function limparBuscaDrawerPreset() {
  const containerBusca = document.querySelector('.drawer-busca-container');
  const inputBusca = document.getElementById('input-busca-drawer-preset');
  const btnLimpar = document.getElementById('btn-limpar-busca-drawer');

  if (timerInatividadeBuscaDrawer) {
    clearTimeout(timerInatividadeBuscaDrawer);
    timerInatividadeBuscaDrawer = null;
  }

  if (containerBusca) containerBusca.classList.remove('digitando-ativo');
  if (inputBusca) {
    inputBusca.classList.remove('digitando-ativo');
    inputBusca.value = '';
  }
  if (btnLimpar) btnLimpar.style.display = 'none';
  if (presetAbertoDetalhesId) {
    renderizarItensDrawerPreset(presetAbertoDetalhesId, '');
  }
}

// Remover item do preset (sincronizado na Nuvem)
function removerItemDoPreset(presetId, itemId, event) {
  if (event) {
    event.stopPropagation();
    event.preventDefault();
  }

  if (presetId === 'meu_preset') {
    if (!AppState.meuPreset) {
      const salvoStr = localStorage.getItem('meu_preset_usuario_v1');
      if (salvoStr) {
        try { AppState.meuPreset = JSON.parse(salvoStr); } catch (e) {}
      }
    }
    if (AppState.meuPreset) {
      AppState.meuPreset.ids = (AppState.meuPreset.ids || []).filter(id => id !== itemId);
      localStorage.setItem('meu_preset_usuario_v1', JSON.stringify(AppState.meuPreset));
      forcarSincronizacaoImediataNuvem();
      atualizarStatusMeuPreset();
    }
  } else {
    const listaNuvem = (AppState.listasSalvasNuvem || []).find(l => l.id === presetId);
    if (listaNuvem) {
      listaNuvem.ids = (listaNuvem.ids || []).filter(id => id !== itemId);
      localStorage.setItem('listas_salvas_nuvem_v1', JSON.stringify(AppState.listasSalvasNuvem));
      forcarSincronizacaoImediataNuvem();
      renderizarListasSalvasNuvem();
    } else {
      const preset = PRESETS_LISTA.find(p => p.id === presetId);
      if (preset) {
        preset.ids = preset.ids.filter(id => id !== itemId);
        if (!AppState.presetsEditadosNuvem) AppState.presetsEditadosNuvem = {};
        AppState.presetsEditadosNuvem[presetId] = [...preset.ids];
        localStorage.setItem('presets_editados_nuvem_v1', JSON.stringify(AppState.presetsEditadosNuvem));
        forcarSincronizacaoImediataNuvem();
        const btnCard = document.getElementById(`btn-toggle-preset-${presetId}`);
        if (btnCard) {
          btnCard.innerHTML = `📋 ${preset.ids.length} produtos <span>▸</span>`;
        }
      }
    }
  }

  const inputBusca = document.getElementById('input-busca-drawer-preset');
  const termoAtual = inputBusca ? inputBusca.value : '';
  renderizarItensDrawerPreset(presetId, termoAtual);
  mostrarNotificacaoToast('🗑️ Item removido e salvo na nuvem!');
}

// Adicionar item do catálogo geral ao preset (sincronizado na Nuvem)
function adicionarItemAoPreset(presetId, itemId, event) {
  if (event) {
    event.stopPropagation();
    event.preventDefault();
  }

  if (presetId === 'meu_preset') {
    let dados = AppState.meuPreset || { data: new Date().toLocaleDateString('pt-BR'), ids: [] };
    if (!dados.ids) dados.ids = [];
    if (!dados.ids.includes(itemId)) {
      dados.ids.push(itemId);
      AppState.meuPreset = dados;
      localStorage.setItem('meu_preset_usuario_v1', JSON.stringify(dados));
      forcarSincronizacaoImediataNuvem();
      atualizarStatusMeuPreset();
    }
  } else {
    const listaNuvem = (AppState.listasSalvasNuvem || []).find(l => l.id === presetId);
    if (listaNuvem) {
      if (!listaNuvem.ids) listaNuvem.ids = [];
      if (!listaNuvem.ids.includes(itemId)) {
        listaNuvem.ids.push(itemId);
        localStorage.setItem('listas_salvas_nuvem_v1', JSON.stringify(AppState.listasSalvasNuvem));
        forcarSincronizacaoImediataNuvem();
        renderizarListasSalvasNuvem();
      }
    } else {
      const preset = PRESETS_LISTA.find(p => p.id === presetId);
      if (preset) {
        if (!preset.ids) preset.ids = [];
        if (!preset.ids.includes(itemId)) {
          preset.ids.push(itemId);
          if (!AppState.presetsEditadosNuvem) AppState.presetsEditadosNuvem = {};
          AppState.presetsEditadosNuvem[presetId] = [...preset.ids];
          localStorage.setItem('presets_editados_nuvem_v1', JSON.stringify(AppState.presetsEditadosNuvem));
          forcarSincronizacaoImediataNuvem();
          const btnCard = document.getElementById(`btn-toggle-preset-${presetId}`);
          if (btnCard) {
            btnCard.innerHTML = `📋 ${preset.ids.length} produtos <span>▸</span>`;
          }
        }
      }
    }
  }

  const inputBusca = document.getElementById('input-busca-drawer-preset');
  const termoAtual = inputBusca ? inputBusca.value : '';
  renderizarItensDrawerPreset(presetId, termoAtual);
  mostrarNotificacaoToast('☁️ Item adicionado ao preset na nuvem!');
}

// Fechar painel lateral
function fecharDetalhesPreset() {
  presetAbertoDetalhesId = null;
  const drawer = document.getElementById('modal-presets-lado-direito');
  if (drawer) drawer.style.display = 'none';

  limparBuscaDrawerPreset();

  document.querySelectorAll('.btn-ver-itens-preset').forEach(b => b.classList.remove('ativo'));
}

// Fechar todo o modal de presets e gaveta
function fecharModalPresetsCompleto() {
  fecharDetalhesPreset();
  fecharModal('modal-presets-lista');
  marcarBotaoNavegacaoExclusivo(AppState.abaAtiva || 'lista');
}

// Fechar ambos os modais ao clicar em qualquer área externa aos cartões
function aoClicarForaModalPresets(event) {
  const target = event.target;
  const contentPrincipal = document.querySelector('.modal-presets-content');
  const drawerDireito = document.getElementById('modal-presets-lado-direito');

  const clicouNoContent = contentPrincipal && contentPrincipal.contains(target);
  const clicouNoDrawer = drawerDireito && drawerDireito.style.display !== 'none' && drawerDireito.contains(target);

  if (!clicouNoContent && !clicouNoDrawer) {
    fecharModalPresetsCompleto();
  }
}

// Restaura itens customizados, quantidades e marcas ao aplicar uma lista salva
function restaurarItensPresetNoCatalogo(dadosLista, modo = 'substituir') {
  if (!dadosLista) return 0;

  const fontesRestaurar = [];
  if (Array.isArray(dadosLista.itensSnapshot)) fontesRestaurar.push(...dadosLista.itensSnapshot);
  if (Array.isArray(dadosLista.itensCustom)) fontesRestaurar.push(...dadosLista.itensCustom);

  fontesRestaurar.forEach(itemSalvo => {
    if (!itemSalvo || !itemSalvo.id) return;
    const existe = AppState.catalogo.find(c => String(c.id) === String(itemSalvo.id) || (c.nome || '').toLowerCase().trim() === (itemSalvo.nome || '').toLowerCase().trim());
    if (!existe) {
      AppState.catalogo.unshift({
        ...itemSalvo,
        selecionado: false,
        comprado: false,
        qtde: itemSalvo.qtde || 1
      });
    }
    if (Array.isArray(AppState.itensExcluidos) && itemSalvo.nome) {
      const nomeNorm = itemSalvo.nome.toLowerCase().trim();
      AppState.itensExcluidos = AppState.itensExcluidos.filter(n => n !== nomeNorm);
    }
  });

  // Garante também itens padrão presentes nos IDs caso tenham sido excluídos anteriormente
  if (Array.isArray(dadosLista.ids)) {
    dadosLista.ids.forEach(id => {
      const jaTem = AppState.catalogo.some(c => String(c.id) === String(id));
      if (!jaTem) {
        const padrao = CATALOGO_PADRAO_EXPANDIDO.find(cp => String(cp.id) === String(id));
        if (padrao) {
          AppState.catalogo.unshift({ ...padrao, selecionado: false, comprado: false, qtde: 1 });
          if (Array.isArray(AppState.itensExcluidos)) {
            const nomeNorm = (padrao.nome || '').toLowerCase().trim();
            AppState.itensExcluidos = AppState.itensExcluidos.filter(n => n !== nomeNorm);
          }
        }
      }
    });
  }

  if (modo === 'substituir') {
    AppState.catalogo.forEach(it => {
      it.selecionado = false;
      it.comprado = false;
      it._compradoExplicitoListaNormal = false;
      it.compradoPor = null;
      it.compradoPorIcone = null;
      it.compradoEm = null;
      it.precoRegistradoMercado = 0;
    });
  }

  const idSet = new Set(dadosLista.ids || []);
  const detalhes = dadosLista.itensDetalhes || {};
  let marcadosCount = 0;

  AppState.catalogo.forEach(it => {
    if (idSet.has(it.id)) {
      it.selecionado = true;
      it.comprado = false;
      it._compradoExplicitoListaNormal = false;
      it.compradoPor = null;
      it.compradoPorIcone = null;
      it.compradoEm = null;
      it.precoRegistradoMercado = 0;
      if (detalhes[it.id]) {
        if (detalhes[it.id].qtde) it.qtde = detalhes[it.id].qtde;
        if (detalhes[it.id].marca !== undefined) it.marca = detalhes[it.id].marca;
      }
      marcadosCount++;
    }
  });

  return marcadosCount;
}

// Aplicar preset ou lista salva na nuvem aos itens do catálogo
function aplicarPreset(presetId, modo = 'substituir') {
  const objPreset = obterObjetoPresetPorId(presetId);
  if (!objPreset) return;

  const marcadosCount = restaurarItensPresetNoCatalogo(objPreset, modo);

  sincronizarListaAtivaComCatalogo();
  forcarSincronizacaoImediataNuvem();
  renderizarTudo();
  atualizarContadorSidebarMontar();
  fecharModalPresetsCompleto();

  mostrarNotificacaoToast(`✓ Lista "${objPreset.nome}" aplicada com ${marcadosCount} itens!`);
}

// Salvar a seleção atual como "Minha Lista Escolhida" na Nuvem
function salvarComoMeuPreset() {
  const selecionados = (AppState.catalogo || []).filter(p => p.selecionado);
  if (selecionados.length === 0) {
    alert('⚠️ Selecione pelo menos 1 produto na sua lista antes de gravar na nuvem!');
    return;
  }

  const dadosPreset = obterDadosListaEscolhidaAtual();
  AppState.meuPreset = dadosPreset;
  localStorage.setItem('meu_preset_usuario_v1', JSON.stringify(dadosPreset));

  // Se o usuário também preencheu um nome no campo de nova lista, já grava também na lista nomeada
  const inputNome = document.getElementById('input-nome-lista-nuvem');
  const nomeDigitado = inputNome ? inputNome.value.trim() : '';
  if (nomeDigitado) {
    if (!Array.isArray(AppState.listasSalvasNuvem)) AppState.listasSalvasNuvem = [];
    const novaLista = {
      id: 'nuvem_lista_' + Date.now(),
      nome: nomeDigitado,
      icone: '☁️',
      ...dadosPreset
    };
    AppState.listasSalvasNuvem.unshift(novaLista);
    localStorage.setItem('listas_salvas_nuvem_v1', JSON.stringify(AppState.listasSalvasNuvem));
    inputNome.value = '';
    renderizarListasSalvasNuvem();
  }

  forcarSincronizacaoImediataNuvem();
  atualizarStatusMeuPreset();

  // Feedback visual no botão
  const btnGravar = document.getElementById('btn-gravar-lista-escolhida');
  if (btnGravar) {
    const htmlOriginal = btnGravar.innerHTML;
    btnGravar.innerHTML = `✓ Gravado na Nuvem (${selecionados.length})!`;
    btnGravar.classList.add('gravado-sucesso');
    setTimeout(() => {
      btnGravar.innerHTML = htmlOriginal;
      btnGravar.classList.remove('gravado-sucesso');
    }, 2400);
  }

  mostrarNotificacaoToast(`☁️ Lista escolhida gravada na nuvem com ${selecionados.length} itens!`);
}

// Salvar a lista escolhida como uma Nova Lista Nomeada na Nuvem
function salvarNovaListaEscolhidaNuvem() {
  const selecionados = (AppState.catalogo || []).filter(p => p.selecionado);
  if (selecionados.length === 0) {
    alert('⚠️ Selecione pelo menos 1 produto na sua lista antes de gravar na nuvem!');
    return;
  }

  const inputNome = document.getElementById('input-nome-lista-nuvem');
  let nomeLista = inputNome ? inputNome.value.trim() : '';
  if (!nomeLista) {
    const numListas = (Array.isArray(AppState.listasSalvasNuvem) ? AppState.listasSalvasNuvem.length : 0) + 1;
    nomeLista = `Minha Lista #${numListas} (${new Date().toLocaleDateString('pt-BR')})`;
  }

  const dadosPreset = obterDadosListaEscolhidaAtual();

  // Atualiza também o favorito principal na nuvem
  AppState.meuPreset = dadosPreset;
  localStorage.setItem('meu_preset_usuario_v1', JSON.stringify(dadosPreset));

  if (!Array.isArray(AppState.listasSalvasNuvem)) AppState.listasSalvasNuvem = [];
  const novaLista = {
    id: 'nuvem_lista_' + Date.now(),
    nome: nomeLista,
    icone: '☁️',
    ...dadosPreset
  };
  AppState.listasSalvasNuvem.unshift(novaLista);
  localStorage.setItem('listas_salvas_nuvem_v1', JSON.stringify(AppState.listasSalvasNuvem));

  if (inputNome) inputNome.value = '';

  forcarSincronizacaoImediataNuvem();
  atualizarStatusMeuPreset();
  renderizarListasSalvasNuvem();

  const btnNova = document.getElementById('btn-salvar-nova-lista-nuvem');
  if (btnNova) {
    const txtOrig = btnNova.innerHTML;
    btnNova.innerHTML = '✓ Salva na Nuvem!';
    setTimeout(() => { btnNova.innerHTML = txtOrig; }, 2200);
  }

  mostrarNotificacaoToast(`☁️ Lista "${nomeLista}" gravada na nuvem com ${selecionados.length} itens!`);
}

// Excluir uma lista personalizada salva na nuvem
function excluirListaSalvaNuvem(listaId, event) {
  if (event) {
    event.stopPropagation();
    event.preventDefault();
  }
  if (!Array.isArray(AppState.listasSalvasNuvem)) return;
  const alvo = AppState.listasSalvasNuvem.find(l => l.id === listaId);
  if (!alvo) return;

  if (!confirm(`Excluir a lista "${alvo.nome || 'Lista salva'}" da nuvem?`)) {
    return;
  }

  AppState.listasSalvasNuvem = AppState.listasSalvasNuvem.filter(l => l.id !== listaId);
  localStorage.setItem('listas_salvas_nuvem_v1', JSON.stringify(AppState.listasSalvasNuvem));

  if (presetAbertoDetalhesId === listaId) {
    fecharDetalhesPreset();
  }

  forcarSincronizacaoImediataNuvem();
  renderizarListasSalvasNuvem();
  mostrarNotificacaoToast(`🗑️ Lista "${alvo.nome}" removida da nuvem.`);
}

// Carregar Meu Preset da Nuvem / Local
function aplicarMeuPreset(modo = 'substituir') {
  let dados = AppState.meuPreset;
  if (!dados) {
    const salvoStr = localStorage.getItem('meu_preset_usuario_v1');
    if (salvoStr) {
      try { dados = JSON.parse(salvoStr); } catch (e) {}
    }
  }
  if (!dados || !Array.isArray(dados.ids) || dados.ids.length === 0) {
    alert('Nenhuma lista favorita foi gravada na nuvem ainda.');
    return;
  }

  try {
    const count = restaurarItensPresetNoCatalogo(dados, modo);

    sincronizarListaAtivaComCatalogo();
    forcarSincronizacaoImediataNuvem();
    renderizarTudo();
    atualizarContadorSidebarMontar();
    fecharModalPresetsCompleto();

    mostrarNotificacaoToast(`⚡ Lista favorita da nuvem carregada com ${count} itens!`);
  } catch (e) {
    console.error('Erro ao carregar preset', e);
  }
}

// Atualiza o card de status do Meu Preset no modal
function atualizarStatusMeuPreset() {
  const statusEl = document.getElementById('meu-preset-status');
  const btnCarregar = document.getElementById('btn-carregar-meu-preset');
  const btnSomar = document.getElementById('btn-somar-meu-preset');
  const badgeAtual = document.getElementById('badge-lista-atual-preset');

  const qtdAtualMarcados = (AppState.catalogo || []).filter(p => p.selecionado).length;
  if (badgeAtual) {
    badgeAtual.textContent = `${qtdAtualMarcados} selecionados agora`;
  }

  if (!statusEl || !btnCarregar) return;

  let dados = AppState.meuPreset;
  if (!dados) {
    const salvoStr = localStorage.getItem('meu_preset_usuario_v1');
    if (salvoStr) {
      try {
        dados = JSON.parse(salvoStr);
        AppState.meuPreset = dados;
      } catch (e) {}
    }
  }

  if (dados && Array.isArray(dados.ids) && dados.ids.length > 0) {
    statusEl.innerHTML = `
      <span style="display: inline-flex; align-items: center; flex-wrap: wrap; gap: 6px;">
        <strong style="color: #10B981;">☁️ ✓ ${dados.ids.length} itens salvos na nuvem</strong> <span>em ${escapeHtml(dados.data || '')}</span>
        <button id="btn-toggle-preset-meu_preset" class="btn-meu-preset-ver-itens" onclick="alternarDetalhesItensPreset('meu_preset')" title="Ver itens gravados na nuvem">📋 Ver Itens</button>
      </span>
    `;
    btnCarregar.disabled = false;
    if (btnSomar) btnSomar.disabled = false;
  } else {
    statusEl.textContent = 'Nenhuma lista personalizada salva na nuvem ainda.';
    btnCarregar.disabled = true;
    if (btnSomar) btnSomar.disabled = true;
  }
}

// Notificação Toast rápida e discreta
function mostrarNotificacaoToast(mensagem) {
  // Em COMPRAR e CRIAR LISTA, permite notificações de Compra Finalizada, Gravação na Nuvem / Presets e Compra Rápida
  if (AppState && (AppState.abaAtiva === 'lista' || AppState.abaAtiva === 'despensa')) {
    const ehToastPermitido = mensagem.includes('🎉 Compra finalizada') ||
                             mensagem.includes('☁️') ||
                             mensagem.includes('⚡') ||
                             mensagem.includes('Emergencial') ||
                             mensagem.includes('Compra Rápida') ||
                             mensagem.includes('nuvem') ||
                             mensagem.includes('Nuvem') ||
                             mensagem.includes('Lista') ||
                             mensagem.includes('Preset') ||
                             mensagem.includes('Favorito') ||
                             mensagem.includes('favorit') ||
                             mensagem.includes('⭐') ||
                             mensagem.includes('☆') ||
                             mensagem.includes('🛒') ||
                             mensagem.includes('↺') ||
                             mensagem.includes('🗑️') ||
                             mensagem.includes('Catálogo') ||
                             mensagem.includes('Montar Lista');
    if (!ehToastPermitido) {
      return;
    }
  }
  let toast = document.getElementById('toast-notificacao-flutuante');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'toast-notificacao-flutuante';
    toast.className = 'toast-notificacao-flutuante';
    document.body.appendChild(toast);
  }

  toast.textContent = mensagem;
  toast.classList.add('visivel');

  clearTimeout(toast._timer);
  toast._timer = setTimeout(() => {
    toast.classList.remove('visivel');
  }, 3200);
}

// Atualização Manual de Cotação de Preços dos Supermercados do DF
async function atualizarCotacaoManual() {
  const btn = document.getElementById('btn-atualizar-cotacao');
  const icone = btn ? btn.querySelector('.btn-cotacao-icone') : null;
  const texto = btn ? btn.querySelector('.btn-cotacao-texto') : null;
  
  if (btn) btn.classList.add('atualizando');
  if (texto) texto.textContent = 'VARRENDO MERCADOS...';

  try {
    // 1. Tenta acionar a raspagem real via servidor Python
    let raspagemAoVivo = false;
    try {
      const respApi = await fetch('/api/atualizar-cotacao', { 
        method: 'POST',
        headers: { 'Content-Type': 'application/json' }
      });
      if (respApi.ok) {
        const resJson = await respApi.json();
        if (resJson.sucesso) {
          raspagemAoVivo = true;
          console.log('[Raspagem DF] Coleta executada com sucesso:', resJson);
        }
      }
    } catch(errApi) {
      console.log('[Raspagem DF] Servidor estático ativo, recarregando base local de cotações.');
    }

    // 2. Recarrega o arquivo precos_mercados_df.json atualizado
    const timestamp = Date.now();
    const resp = await fetch('precos_mercados_df.json?_t=' + timestamp);
    if (resp.ok) {
      const dados = await resp.json();
      if (dados && dados.cotacoes) {
        window.COTACOES_REAIS_DF = dados.cotacoes;
        window.COTACOES_REAIS_META = {
          data: dados.ultima_atualizacao,
          total: dados.total_produtos
        };
      }
    }

    // 3. Atualizar tela e interfaces
    if (typeof atualizarCardResumo === 'function') atualizarCardResumo();
    if (typeof renderizarListaCompras === 'function' && AppState.abaAtiva === 'lista') renderizarListaCompras();
    if (typeof renderizarComparadorDF === 'function' && AppState.abaAtiva === 'mercados') renderizarComparadorDF();
    if (typeof renderizarCatalogoDespensa === 'function' && AppState.abaAtiva === 'despensa') renderizarCatalogoDespensa();

    if (raspagemAoVivo) {
      mostrarNotificacaoToast('🚀 Preços raspados e atualizados em tempo real!');
    } else {
      mostrarNotificacaoToast('✨ Cotações da base recarregadas com sucesso!');
    }
    if (texto) texto.textContent = '✓ ATUALIZADO!';
  } catch (err) {
    console.error('Erro ao atualizar cotações:', err);
    if (typeof atualizarCardResumo === 'function') atualizarCardResumo();
    if (typeof renderizarListaCompras === 'function') renderizarListaCompras();
    mostrarNotificacaoToast('⚡ Cotação recalculada!');
    if (texto) texto.textContent = '✓ ATUALIZADO!';
  } finally {
    setTimeout(() => {
      if (btn) btn.classList.remove('atualizando');
      if (texto) texto.textContent = 'ATUALIZAR COTAÇÃO';
    }, 2200);
  }
}

// =========================================================================
// ⚡ FAVOR COMPRAR!! • COMPRA RÁPIDA COM LISTA INTELIGENTE, VOZ E FAVORITOS
// =========================================================================

const IDS_COTIDIANO_COMPRA_RAPIDA = [
  // Padaria & Laticínios Matinais
  'l_leite_int', 'pad_pao_frances', 'pad_pao_forma', 'l_ovos_30',
  'l_manteiga', 'l_requeijao', 'l_mussarela', 'l_presunto',
  'pad_pao_queijo', 'l_creme_leite', 'l_leite_cond', 'l_iogurte',
  // Básicos do Dia a Dia
  'b_cafe', 'b_acucar_ref', 'b_arroz_5kg', 'b_feijao_car',
  'b_oleo_soja', 'b_macarrao_esp', 'b_extrato_tomate', 'b_sal_ref',
  'b_farinha_trigo', 'b_achoc_nescau',
  // Hortifrúti do Dia
  'h_banana_prata', 'h_tomate_sal', 'h_cebola_br', 'h_alho',
  'h_batata', 'h_alface_cresp', 'h_limao', 'h_cenoura',
  'h_cheiro_verde', 'h_maca_gala',
  // Carnes Rápidas da Semana
  'c_patinho', 'f_peito_osso', 'c_contrafile', 'c_calabresa', 'f_coxa_sobre',
  // Limpeza & Higiene Urgente
  'hig_papel_dup', 'limp_detergente', 'hig_sab_barra', 'hig_creme_dent',
  'limp_sabao', 'limp_qboa', 'limp_esponja', 'limp_saco_lixo',
  // Bebidas Rápidas
  'beb_coca_lata_350', 'beb_suco_prats_laranja', 'beb_sococo_1l'
];

// Termos genéricos de grupo (trazem até 20 opções sem exibir quantidade verde enquanto não marcados)
const TERMOS_GRUPO_OPCOES_CR = new Set([
  'carne', 'carnes', 'mistura',
  'verdura', 'verduras', 'legume', 'legumes', 'salada', 'hortifruti',
  'grao', 'graos', 'grão', 'grãos', 'basico', 'basicos', 'básico', 'básicos',
  'fruta', 'frutas'
]);

// Dicionário Inteligente de Termos Rápidos (ex: "arroz, feijão, pão, carne, verduras, grãos")
const MAPA_TERMOS_INTELIGENTES_CR = {
  'arroz': ['b_arroz_5kg'],
  'feijao': ['b_feijao_car'],
  'feijão': ['b_feijao_car'],
  'pao': ['pad_pao_frances'],
  'pão': ['pad_pao_frances'],
  'paes': ['pad_pao_frances', 'pad_pao_forma'],
  'pães': ['pad_pao_frances', 'pad_pao_forma'],
  'pao de forma': ['pad_pao_forma'],
  'pão de forma': ['pad_pao_forma'],
  'pao frances': ['pad_pao_frances'],
  'pão francês': ['pad_pao_frances'],
  'pao de queijo': ['pad_pao_queijo'],
  'pão de queijo': ['pad_pao_queijo'],
  'carne': [
    'c_contrafile', 'c_alcatra', 'c_patinho', 'c_picanha', 'c_costela',
    'c_fraldinha', 'c_maminha', 'c_acem_cubos', 'c_acem_moido', 'c_coxao_mole',
    'c_coxao_duro', 'c_file_mignon', 'c_cupim', 'c_musculo', 'c_lagarto',
    'f_peito_osso', 'f_coxa_sobre', 'f_sassami', 'c_calabresa', 'c_toscana'
  ],
  'carnes': [
    'c_contrafile', 'c_alcatra', 'c_patinho', 'c_picanha', 'c_costela',
    'c_fraldinha', 'c_maminha', 'c_acem_cubos', 'c_acem_moido', 'c_coxao_mole',
    'c_coxao_duro', 'c_file_mignon', 'c_cupim', 'c_musculo', 'c_lagarto',
    'f_peito_osso', 'f_coxa_sobre', 'f_sassami', 'c_calabresa', 'c_toscana'
  ],
  'mistura': [
    'c_contrafile', 'c_alcatra', 'c_patinho', 'c_picanha', 'c_costela',
    'c_fraldinha', 'c_maminha', 'c_acem_cubos', 'c_acem_moido', 'c_coxao_mole',
    'c_coxao_duro', 'c_file_mignon', 'c_cupim', 'c_musculo', 'c_lagarto',
    'f_peito_osso', 'f_coxa_sobre', 'f_sassami', 'c_calabresa', 'c_toscana'
  ],
  'carne moida': ['c_patinho'],
  'carne moída': ['c_patinho'],
  'bife': ['c_contrafile'],
  'frango': ['f_peito_osso'],
  'peito de frango': ['f_peito_osso'],
  'linguica': ['c_calabresa'],
  'linguiça': ['c_calabresa'],
  'verdura': [
    'h_alface_cresp', 'h_alface_amer', 'h_tomate_sal', 'h_tomate_ita', 'h_cheiro_verde',
    'h_cebola_br', 'h_cebola_rx', 'h_batata', 'h_cenoura', 'h_couve',
    'h_rucula', 'h_espinafre', 'h_brocolis_ninja', 'h_couve_flor', 'h_repolho_verde',
    'h_abobrinha', 'h_pepino', 'h_pimentao_vd', 'h_beterraba', 'h_chuchu'
  ],
  'verduras': [
    'h_alface_cresp', 'h_alface_amer', 'h_tomate_sal', 'h_tomate_ita', 'h_cheiro_verde',
    'h_cebola_br', 'h_cebola_rx', 'h_batata', 'h_cenoura', 'h_couve',
    'h_rucula', 'h_espinafre', 'h_brocolis_ninja', 'h_couve_flor', 'h_repolho_verde',
    'h_abobrinha', 'h_pepino', 'h_pimentao_vd', 'h_beterraba', 'h_chuchu'
  ],
  'hortifruti': [
    'h_alface_cresp', 'h_tomate_sal', 'h_cheiro_verde', 'h_cebola_br', 'h_alho',
    'h_batata', 'h_cenoura', 'h_couve', 'h_banana_prata', 'h_maca_gala',
    'h_limao', 'h_laranja', 'h_mamao', 'h_abobrinha', 'h_pepino',
    'h_pimentao_vd', 'h_beterraba', 'h_chuchu', 'h_mandioca', 'h_brocolis_ninja'
  ],
  'salada': [
    'h_alface_cresp', 'h_alface_amer', 'h_tomate_sal', 'h_tomate_cereja', 'h_cheiro_verde',
    'h_cebola_br', 'h_cebola_rx', 'h_cenoura', 'h_couve', 'h_pepino',
    'h_rucula', 'h_agriao', 'h_espinafre', 'h_beterraba', 'h_repolho_verde',
    'h_repolho_roxo', 'h_brocolis_ninja', 'h_couve_flor', 'h_acelga', 'h_limao'
  ],
  'legume': [
    'h_batata', 'h_batatadoce', 'h_cenoura', 'h_beterraba', 'h_tomate_sal',
    'h_tomate_ita', 'h_cebola_br', 'h_cebola_rx', 'h_alho', 'h_abobrinha',
    'h_berinjela', 'h_chuchu', 'h_pepino', 'h_pimentao_vd', 'h_pimentao_col',
    'h_mandioca', 'h_quiabo', 'h_abobora', 'h_vagem', 'h_inhame'
  ],
  'legumes': [
    'h_batata', 'h_batatadoce', 'h_cenoura', 'h_beterraba', 'h_tomate_sal',
    'h_tomate_ita', 'h_cebola_br', 'h_cebola_rx', 'h_alho', 'h_abobrinha',
    'h_berinjela', 'h_chuchu', 'h_pepino', 'h_pimentao_vd', 'h_pimentao_col',
    'h_mandioca', 'h_quiabo', 'h_abobora', 'h_vagem', 'h_inhame'
  ],
  'grao': [
    'b_arroz_5kg', 'b_arroz_parb', 'b_arroz_int', 'b_feijao_car', 'b_feijao_pt',
    'b_feijao_fradinho', 'b_feijao_vermelho', 'b_feijao_branco', 'b_lentilha', 'b_grao_bico',
    'b_ervilha_seca', 'b_pipoca', 'b_farinha_cuscuz', 'b_aveia_flocos', 'b_granola_trad',
    'b_chia_graos', 'b_linhaca_dourada', 'b_quinoa_graos', 'b_milho_lata', 'b_ervilha_lata'
  ],
  'graos': [
    'b_arroz_5kg', 'b_arroz_parb', 'b_arroz_int', 'b_feijao_car', 'b_feijao_pt',
    'b_feijao_fradinho', 'b_feijao_vermelho', 'b_feijao_branco', 'b_lentilha', 'b_grao_bico',
    'b_ervilha_seca', 'b_pipoca', 'b_farinha_cuscuz', 'b_aveia_flocos', 'b_granola_trad',
    'b_chia_graos', 'b_linhaca_dourada', 'b_quinoa_graos', 'b_milho_lata', 'b_ervilha_lata'
  ],
  'grão': [
    'b_arroz_5kg', 'b_arroz_parb', 'b_arroz_int', 'b_feijao_car', 'b_feijao_pt',
    'b_feijao_fradinho', 'b_feijao_vermelho', 'b_feijao_branco', 'b_lentilha', 'b_grao_bico',
    'b_ervilha_seca', 'b_pipoca', 'b_farinha_cuscuz', 'b_aveia_flocos', 'b_granola_trad',
    'b_chia_graos', 'b_linhaca_dourada', 'b_quinoa_graos', 'b_milho_lata', 'b_ervilha_lata'
  ],
  'grãos': [
    'b_arroz_5kg', 'b_arroz_parb', 'b_arroz_int', 'b_feijao_car', 'b_feijao_pt',
    'b_feijao_fradinho', 'b_feijao_vermelho', 'b_feijao_branco', 'b_lentilha', 'b_grao_bico',
    'b_ervilha_seca', 'b_pipoca', 'b_farinha_cuscuz', 'b_aveia_flocos', 'b_granola_trad',
    'b_chia_graos', 'b_linhaca_dourada', 'b_quinoa_graos', 'b_milho_lata', 'b_ervilha_lata'
  ],
  'basico': [
    'b_arroz_5kg', 'b_feijao_car', 'b_feijao_pt', 'b_cafe', 'b_acucar_ref',
    'b_acucar_cris', 'b_oleo_soja', 'b_azeite', 'b_macarrao_esp', 'b_macarrao_par',
    'b_sal_ref', 'b_farinha_trigo', 'b_farinha_mand', 'b_fuba', 'b_extrato_tomate',
    'b_molho_tomate_sache', 'b_achoc_nescau', 'b_milho_lata', 'b_maionese_pote', 'b_pipoca'
  ],
  'basicos': [
    'b_arroz_5kg', 'b_feijao_car', 'b_feijao_pt', 'b_cafe', 'b_acucar_ref',
    'b_acucar_cris', 'b_oleo_soja', 'b_azeite', 'b_macarrao_esp', 'b_macarrao_par',
    'b_sal_ref', 'b_farinha_trigo', 'b_farinha_mand', 'b_fuba', 'b_extrato_tomate',
    'b_molho_tomate_sache', 'b_achoc_nescau', 'b_milho_lata', 'b_maionese_pote', 'b_pipoca'
  ],
  'básico': [
    'b_arroz_5kg', 'b_feijao_car', 'b_feijao_pt', 'b_cafe', 'b_acucar_ref',
    'b_acucar_cris', 'b_oleo_soja', 'b_azeite', 'b_macarrao_esp', 'b_macarrao_par',
    'b_sal_ref', 'b_farinha_trigo', 'b_farinha_mand', 'b_fuba', 'b_extrato_tomate',
    'b_molho_tomate_sache', 'b_achoc_nescau', 'b_milho_lata', 'b_maionese_pote', 'b_pipoca'
  ],
  'básicos': [
    'b_arroz_5kg', 'b_feijao_car', 'b_feijao_pt', 'b_cafe', 'b_acucar_ref',
    'b_acucar_cris', 'b_oleo_soja', 'b_azeite', 'b_macarrao_esp', 'b_macarrao_par',
    'b_sal_ref', 'b_farinha_trigo', 'b_farinha_mand', 'b_fuba', 'b_extrato_tomate',
    'b_molho_tomate_sache', 'b_achoc_nescau', 'b_milho_lata', 'b_maionese_pote', 'b_pipoca'
  ],
  'fruta': [
    'h_banana_prata', 'h_banana_nanica', 'h_maca_gala', 'h_maca_fuji', 'h_mamao',
    'h_laranja', 'h_limao', 'h_abacaxi', 'h_melancia', 'h_melao',
    'h_uva', 'h_morango', 'h_abacate', 'h_manga', 'h_manga_tommy',
    'h_maracuja', 'h_maracuja_doce', 'h_caqui', 'h_jabuticaba', 'h_pitaya'
  ],
  'frutas': [
    'h_banana_prata', 'h_banana_nanica', 'h_maca_gala', 'h_maca_fuji', 'h_mamao',
    'h_laranja', 'h_limao', 'h_abacaxi', 'h_melancia', 'h_melao',
    'h_uva', 'h_morango', 'h_abacate', 'h_manga', 'h_manga_tommy',
    'h_maracuja', 'h_maracuja_doce', 'h_caqui', 'h_jabuticaba', 'h_pitaya'
  ],
  'leite': ['l_leite_int'],
  'ovo': ['l_ovos_30'],
  'ovos': ['l_ovos_30'],
  'cafe': ['b_cafe'],
  'café': ['b_cafe'],
  'manteiga': ['l_manteiga'],
  'requeijao': ['l_requeijao'],
  'requeijão': ['l_requeijao'],
  'queijo': ['l_mussarela'],
  'mussarela': ['l_mussarela'],
  'presunto': ['l_presunto'],
  'acucar': ['b_acucar_ref'],
  'açúcar': ['b_acucar_ref'],
  'oleo': ['b_oleo_soja'],
  'óleo': ['b_oleo_soja'],
  'macarrao': ['b_macarrao_esp'],
  'macarrão': ['b_macarrao_esp'],
  'molho': ['b_extrato_tomate'],
  'sal': ['b_sal_ref'],
  'farinha': ['b_farinha_trigo'],
  'nescau': ['b_achoc_nescau'],
  'toddy': ['b_achoc_toddy'],
  'banana': ['h_banana_prata'],
  'tomate': ['h_tomate_sal'],
  'cebola': ['h_cebola_br'],
  'alho': ['h_alho'],
  'batata': ['h_batata'],
  'alface': ['h_alface_cresp'],
  'limao': ['h_limao'],
  'limão': ['h_limao'],
  'cenoura': ['h_cenoura'],
  'papel': ['hig_papel_dup'],
  'papel higienico': ['hig_papel_dup'],
  'papel higiênico': ['hig_papel_dup'],
  'detergente': ['limp_detergente'],
  'sabonete': ['hig_sab_barra'],
  'pasta de dente': ['hig_creme_dent'],
  'creme dental': ['hig_creme_dent'],
  'sabao': ['limp_sabao'],
  'sabão': ['limp_sabao'],
  'qboa': ['limp_qboa'],
  'agua sanitaria': ['limp_qboa'],
  'coca': ['beb_coca_lata_350'],
  'refrigerante': ['beb_coca_lata_350'],
  'refri': ['beb_coca_lata_350'],
  'suco': ['beb_suco_prats_laranja']
};

let estadoCompraRapida = {
  categoriaFiltro: 'cotidiano',
  termoBusca: '',
  ordemAlfabetica: true,
  selecionadosTemp: new Map(), // id -> { id, qtde, novoEnvio, jaEstava, adicionadoEmOriginal }
  favoritosIds: null,          // Set de IDs favoritados para a Lista Rápida
  itensInteligentesDetectados: [] // Array de { prod, qtde, termoOriginal, ehOpcaoGrupo }
};

function alternarOrdemAlfabeticaCompraRapida() {
  estadoCompraRapida.ordemAlfabetica = true;
  const btn = document.getElementById('btn-ordem-az-compra-rapida');
  if (btn) {
    btn.classList.add('ativo');
  }
  renderizarGridCompraRapida();
  mostrarNotificacaoToast('🔤 Ordenado de A a Z');
}

function normalizarTextoCR(txt) {
  return (txt || '')
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[.,!?:;"'()[\]{}]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function obterSetFavoritosCompraRapida() {
  if (estadoCompraRapida.favoritosIds instanceof Set) {
    return estadoCompraRapida.favoritosIds;
  }
  let listaSalva = null;
  try {
    const raw = localStorage.getItem('favoritos_compra_rapida_v1');
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed) && parsed.length > 0) {
        listaSalva = parsed.map(String);
      }
    }
  } catch (e) {}

  if (!listaSalva) {
    listaSalva = IDS_COTIDIANO_COMPRA_RAPIDA.map(String);
    try {
      localStorage.setItem('favoritos_compra_rapida_v1', JSON.stringify(listaSalva));
    } catch (e) {}
  }

  estadoCompraRapida.favoritosIds = new Set(listaSalva);
  return estadoCompraRapida.favoritosIds;
}

function alternarFavoritoCompraRapida(prodId, event) {
  if (event) {
    event.stopPropagation();
    event.preventDefault();
  }
  const idStr = String(prodId);
  const favSet = obterSetFavoritosCompraRapida();
  const prod = (AppState.catalogo || []).find(p => String(p.id) === idStr);
  const nomeCurto = prod ? (prod.nome || '').split('(')[0].trim() : 'Produto';

  if (favSet.has(idStr)) {
    favSet.delete(idStr);
    mostrarNotificacaoToast(`⭐ "${nomeCurto}" removido dos favoritos da Lista Rápida.`);
  } else {
    favSet.add(idStr);
    mostrarNotificacaoToast(`⭐ "${nomeCurto}" fixado na Lista Rápida (Cotidiano)!`);
  }

  try {
    localStorage.setItem('favoritos_compra_rapida_v1', JSON.stringify(Array.from(favSet)));
  } catch (e) {}

  renderizarGridCompraRapida();
}

function sincronizarSelecionadosTempCompraRapidaComCatalogo() {
  if (!estadoCompraRapida) return;
  if (!(estadoCompraRapida.selecionadosTemp instanceof Map)) {
    estadoCompraRapida.selecionadosTemp = new Map();
  }
  if (!(estadoCompraRapida.vistosSessaoIds instanceof Set)) {
    estadoCompraRapida.vistosSessaoIds = new Set();
  }

  const idsAtivosNoCatalogo = new Set();
  (AppState.catalogo || []).forEach(prod => {
    const idStr = String(prod.id);
    if (prod.compraRapida && !prod.compradoCR) {
      idsAtivosNoCatalogo.add(idStr);
      estadoCompraRapida.vistosSessaoIds.add(idStr);
      const existente = estadoCompraRapida.selecionadosTemp.get(idStr);
      if (existente) {
        existente.qtde = prod.qtdeCR || existente.qtde || 1;
        existente.jaEstava = true;
        existente.novoEnvio = false;
        existente.adicionadoEmOriginal = prod.adicionadoEmCR || existente.adicionadoEmOriginal || 0;
        existente.adicionadoPorOriginal = prod.adicionadoPorCR || existente.adicionadoPorOriginal || null;
      } else {
        estadoCompraRapida.selecionadosTemp.set(idStr, {
          id: prod.id,
          qtde: prod.qtdeCR || 1,
          jaEstava: true,
          novoEnvio: false,
          adicionadoEmOriginal: prod.adicionadoEmCR || 0,
          adicionadoPorOriginal: prod.adicionadoPorCR || null
        });
      }
      if (!estadoCompraRapida.termoBusca && estadoCompraRapida.qtdesDigitadasPorId instanceof Map) {
        estadoCompraRapida.qtdesDigitadasPorId.delete(idStr);
      }
    }
  });

  // Remove de selecionadosTemp qualquer item que foi desmarcado na nuvem por outro usuário
  Array.from(estadoCompraRapida.selecionadosTemp.keys()).forEach(idStr => {
    if (!idsAtivosNoCatalogo.has(idStr)) {
      estadoCompraRapida.selecionadosTemp.delete(idStr);
      if (!estadoCompraRapida.termoBusca && estadoCompraRapida.qtdesDigitadasPorId instanceof Map) {
        estadoCompraRapida.qtdesDigitadasPorId.delete(idStr);
      }
    }
  });
}

function abrirModalCompraRapida() {
  const modalCfg = document.getElementById('modal-opcoes-header');
  if (modalCfg && modalCfg.style.display !== 'none' && modalCfg.style.display !== '') {
    fecharModal('modal-opcoes-header');
  }

  const modal = document.getElementById('modal-compra-rapida');
  if (!modal) return;

  obterSetFavoritosCompraRapida();

  estadoCompraRapida.vistosSessaoIds = new Set();
  estadoCompraRapida.selecionadosTemp = new Map();
  sincronizarSelecionadosTempCompraRapidaComCatalogo();

  estadoCompraRapida.categoriaFiltro = 'cotidiano';
  estadoCompraRapida.termoBusca = '';
  estadoCompraRapida.ordemAlfabetica = true;
  estadoCompraRapida.itensInteligentesDetectados = [];

  const inputBusca = document.getElementById('input-busca-compra-rapida');
  if (inputBusca) inputBusca.value = '';
  const btnLimpar = document.getElementById('btn-limpar-busca-compra-rapida');
  if (btnLimpar) btnLimpar.style.display = 'none';
  const btnZapAdd = document.getElementById('btn-zap-add-compra-rapida');
  if (btnZapAdd) btnZapAdd.style.display = 'none';
  const previewBar = document.getElementById('cr-smart-preview-bar');
  if (previewBar) previewBar.style.display = 'none';
  const btnOrdemAz = document.getElementById('btn-ordem-az-compra-rapida');
  if (btnOrdemAz) btnOrdemAz.classList.add('ativo');

  document.querySelectorAll('#compra-rapida-abas-cat .cr-cat-pill').forEach(btn => {
    btn.classList.toggle('ativo', btn.getAttribute('data-cat') === 'cotidiano');
  });

  modal.style.display = 'flex';

  marcarBotaoNavegacaoExclusivo('compra-rapida');

  renderizarGridCompraRapida();
  atualizarRodapeModalCompraRapida();
}

function fecharModalCompraRapida() {
  pararVozCompraRapida();
  const modal = document.getElementById('modal-compra-rapida');
  if (modal) modal.style.display = 'none';

  marcarBotaoNavegacaoExclusivo(AppState.abaAtiva || 'lista');
}

function selecionarCategoriaCompraRapida(cat) {
  estadoCompraRapida.categoriaFiltro = cat || 'cotidiano';
  document.querySelectorAll('#compra-rapida-abas-cat .cr-cat-pill').forEach(btn => {
    btn.classList.toggle('ativo', btn.getAttribute('data-cat') === estadoCompraRapida.categoriaFiltro);
  });
  renderizarGridCompraRapida();
}

// Extrai quantidade no início ou no final (ex: "1 leite", "leite 1", "01 leite", "leite 01", "2x café", "café 03")
function extrairQtdeETermoCompraRapida(parteBruta) {
  const limpo = (parteBruta || '').replace(/[.,!?:;]+$/g, '').trim();
  if (!limpo) return { qtde: 1, tinhaQtde: false, termoLimpo: '' };

  // 1. Número na frente: "1 leite", "01 leite", "02 café", "2x pão"
  const matchInicio = limpo.match(/^0*(\d+)\s*(?:x|un|und|unid|unidades)?\s+(.+)$/i);
  if (matchInicio) {
    const numRaw = parseInt(matchInicio[1], 10);
    const q = (!isNaN(numRaw) && numRaw > 0) ? numRaw : 1;
    return { qtde: q, tinhaQtde: true, termoLimpo: matchInicio[2].trim() };
  }

  // 2. Número no final: "leite 1", "leite 01", "café 02", "pão 3x"
  const matchFim = limpo.match(/^(.+?)\s+0*(\d+)\s*(?:x|un|und|unid|unidades)?$/i);
  if (matchFim) {
    const numRaw = parseInt(matchFim[2], 10);
    const q = (!isNaN(numRaw) && numRaw > 0) ? numRaw : 1;
    return { qtde: q, tinhaQtde: true, termoLimpo: matchFim[1].trim() };
  }

  return { qtde: 1, tinhaQtde: false, termoLimpo: limpo };
}

// Auxiliar para encontrar um produto a partir de um termo único limpo
function resolverTermoUnicoCompraRapida(termoLimpo, mapaPorId, catalogo, favSet) {
  const norm = normalizarTextoCR(termoLimpo);
  if (!norm || norm.length < 2) return [];

  const idsMapeados = MAPA_TERMOS_INTELIGENTES_CR[termoLimpo.toLowerCase().trim()] || MAPA_TERMOS_INTELIGENTES_CR[norm];
  if (idsMapeados && idsMapeados.length > 0) {
    const prods = [];
    idsMapeados.forEach(idAlvo => {
      const p = mapaPorId.get(String(idAlvo));
      if (p) prods.push(p);
    });
    if (prods.length > 0) return prods;
  }

  let melhorProd = catalogo.find(p => favSet.has(String(p.id)) && normalizarTextoCR(p.nome).includes(norm));
  if (!melhorProd) {
    melhorProd = catalogo.find(p => normalizarTextoCR(p.nome).startsWith(norm)) ||
                 catalogo.find(p => normalizarTextoCR(p.nome).includes(norm));
  }
  return melhorProd ? [melhorProd] : [];
}

// Interpreta texto digitado ou falado como uma Lista Inteligente (com ou sem vírgulas, com número antes ou depois)
function interpretarListaInteligenteCompraRapida(textoBruto) {
  const texto = (textoBruto || '').replace(/[.,!?:;]+$/g, '').trim();
  if (!texto) return [];

  const catalogo = AppState.catalogo || [];
  const mapaPorId = new Map();
  catalogo.forEach(p => mapaPorId.set(String(p.id), p));
  const favSet = obterSetFavoritosCompraRapida();

  // Divide por vírgula, ponto-e-vírgula, quebra de linha ou " e "
  const temSeparadorMultiplo = /[,;\n]/.test(texto) || /\s+e\s+/i.test(texto);
  let partes = [];
  if (temSeparadorMultiplo) {
    partes = texto
      .split(/[,;\n]+|\s+e\s+/i)
      .map(s => s.replace(/[.,!?:]+$/g, '').trim())
      .filter(s => s.length >= 2);
  } else {
    // Verifica se o texto único (ex: "1 leite", "leite 01", "02 café") resolve diretamente
    const extraidoUnico = extrairQtdeETermoCompraRapida(texto);
    const direto = resolverTermoUnicoCompraRapida(extraidoUnico.termoLimpo, mapaPorId, catalogo, favSet);
    if (direto.length > 0) {
      partes = [texto];
    } else {
      const palavras = texto.split(/\s+/).filter(Boolean);
      if (palavras.length > 1) {
        let idx = 0;
        while (idx < palavras.length) {
          let casou = false;
          for (let tam = Math.min(3, palavras.length - idx); tam >= 1; tam--) {
            let fatia = palavras.slice(idx, idx + tam).join(' ');
            if (tam === 1 && /^\d+$/.test(fatia) && idx + 1 < palavras.length) {
              continue;
            }
            const extFatia = extrairQtdeETermoCompraRapida(fatia);
            const teste = resolverTermoUnicoCompraRapida(extFatia.termoLimpo, mapaPorId, catalogo, favSet);
            if (teste.length > 0) {
              partes.push(fatia);
              idx += tam;
              casou = true;
              break;
            }
          }
          if (!casou) {
            partes.push(palavras[idx]);
            idx++;
          }
        }
      } else {
        partes = [texto];
      }
    }
  }

  const encontrados = [];
  const idsJaIncluidos = new Set();

  partes.forEach(parteOriginal => {
    const { qtde, tinhaQtde, termoLimpo } = extrairQtdeETermoCompraRapida(parteOriginal);
    const norm = normalizarTextoCR(termoLimpo);
    if (!norm || norm.length < 2) return;

    const ehOpcaoGrupo = TERMOS_GRUPO_OPCOES_CR.has(norm) && !tinhaQtde;
    const prodsAchados = resolverTermoUnicoCompraRapida(termoLimpo, mapaPorId, catalogo, favSet);
    if (prodsAchados.length > 0) {
      prodsAchados.forEach(prod => {
        if (!idsJaIncluidos.has(String(prod.id))) {
          idsJaIncluidos.add(String(prod.id));
          encontrados.push({ prod, qtde, tinhaQtde, ehOpcaoGrupo, termoOriginal: termoLimpo });
        }
      });
    } else if (temSeparadorMultiplo && norm.length >= 2) {
      encontrados.push({
        prod: null,
        nomeAvulso: termoLimpo.charAt(0).toUpperCase() + termoLimpo.slice(1),
        qtde,
        tinhaQtde,
        ehOpcaoGrupo: false,
        termoOriginal: termoLimpo
      });
    }
  });

  return encontrados;
}

function atualizarPreviewListaInteligenteCompraRapida() {
  const previewBar = document.getElementById('cr-smart-preview-bar');
  if (previewBar) previewBar.style.display = 'none';

  estadoCompraRapida.qtdesDigitadasPorId = new Map();

  const termo = (estadoCompraRapida.termoBusca || '').trim();
  if (!termo) {
    estadoCompraRapida.itensInteligentesDetectados = [];
    return;
  }

  const detectados = interpretarListaInteligenteCompraRapida(termo);
  estadoCompraRapida.itensInteligentesDetectados = detectados;

  // Ao digitar "1 leite", "leite 1", "01 leite", "leite 01", o número já entra em qtdeCR (em verde) nos cards filtrados!
  const catalogo = AppState.catalogo || [];
  const subPartes = termo
    .split(/[,;\n]+|\s+e\s+/i)
    .map(s => extrairQtdeETermoCompraRapida(s))
    .filter(obj => obj.termoLimpo && normalizarTextoCR(obj.termoLimpo).length >= 2);

  let alterouSelecionado = false;
  let ultimoProdAlterado = null;
  let ultimaQtdeAlterada = 1;

  subPartes.forEach(sub => {
    if (!sub.tinhaQtde) return;
    const normSub = normalizarTextoCR(sub.termoLimpo);
    catalogo.forEach(p => {
      if (normalizarTextoCR(p.nome).includes(normSub) || normalizarTextoCR(p.categoria).includes(normSub)) {
        const idStr = String(p.id);
        estadoCompraRapida.qtdesDigitadasPorId.set(idStr, sub.qtde);
        p.qtdeCR = sub.qtde;
        if (estadoCompraRapida.selecionadosTemp.has(idStr)) {
          const sel = estadoCompraRapida.selecionadosTemp.get(idStr);
          if (sel.qtde !== sub.qtde) {
            sel.qtde = sub.qtde;
            sel.novoEnvio = true;
            alterouSelecionado = true;
            ultimoProdAlterado = p;
            ultimaQtdeAlterada = sub.qtde;
          }
        }
      }
    });
  });

  detectados.forEach(d => {
    if (d.prod && d.tinhaQtde) {
      const idStr = String(d.prod.id);
      estadoCompraRapida.qtdesDigitadasPorId.set(idStr, d.qtde);
      d.prod.qtdeCR = d.qtde;
      if (estadoCompraRapida.selecionadosTemp.has(idStr)) {
        const sel = estadoCompraRapida.selecionadosTemp.get(idStr);
        if (sel.qtde !== d.qtde) {
          sel.qtde = d.qtde;
          sel.novoEnvio = true;
          alterouSelecionado = true;
          ultimoProdAlterado = d.prod;
          ultimaQtdeAlterada = d.qtde;
        }
      }
    }
  });

  if (alterouSelecionado) {
    aplicarCompraRapidaImediata(ultimoProdAlterado ? { tipo: 'compra_rapida', prod: ultimoProdAlterado, qtde: ultimaQtdeAlterada } : null);
    atualizarRodapeModalCompraRapida();
  }
}

function gerarAssinaturaItensCompraRapida(itens) {
  if (!Array.isArray(itens) || itens.length === 0) return '';
  return itens
    .map(it => `${String(it.nome || it.id || '').toLowerCase().trim()}:${Number(it.qtde) || 1}`)
    .sort()
    .join('|');
}

// Remove registros duplicados da mesma sessão de Compra Rápida no Histórico
function deduplicarHistoricoCompraRapida() {
  if (!Array.isArray(AppState.historico) || AppState.historico.length < 2) return false;

  const resultado = [];
  const vistosCR = [];
  let removeuAlgum = false;

  for (const compra of AppState.historico) {
    if (!compra) continue;
    const ehCR = !!(compra.origemCompraRapida || (compra.mercado && String(compra.mercado).includes('Compra Rápida')));
    if (!ehCR) {
      resultado.push(compra);
      continue;
    }

    const assinatura = gerarAssinaturaItensCompraRapida(compra.itens);
    const tsCompra = new Date(compra.data).getTime() || 0;

    // Verifica se já existe no histórico uma Compra Rápida idêntica (mesmos itens em intervalo curto ou ambas emAndamento)
    const duplicataExistente = vistosCR.find(prev => {
      if (String(prev.id) === String(compra.id)) return true;
      if (prev.emAndamento && compra.emAndamento) return true;
      const prevAssinatura = gerarAssinaturaItensCompraRapida(prev.itens);
      const prevTs = new Date(prev.data).getTime() || 0;
      const diffMs = Math.abs(tsCompra - prevTs);
      return assinatura && assinatura === prevAssinatura && diffMs < 15 * 60 * 1000;
    });

    if (duplicataExistente) {
      // Se qualquer uma das duas já foi concluída, garante que o registro mantido fique concluído (emAndamento = false)
      if (!compra.emAndamento) {
        duplicataExistente.emAndamento = false;
      }
      if ((Number(compra.total) || 0) > (Number(duplicataExistente.total) || 0)) {
        duplicataExistente.total = compra.total;
        duplicataExistente.itens = compra.itens;
        duplicataExistente.itensQtd = compra.itensQtd;
      }
      removeuAlgum = true;
    } else {
      vistosCR.push(compra);
      resultado.push(compra);
    }
  }

  if (removeuAlgum) {
    AppState.historico = resultado;
  }
  return removeuAlgum;
}

// Garante que toda Lista Rápida vá automaticamente para o Histórico (e atualize preços/quantidades em tempo real sem duplicar ao concluir)
function sincronizarCompraRapidaNoHistorico(concluirSessao = false) {
  if (!Array.isArray(AppState.historico)) {
    AppState.historico = [];
  }

  deduplicarHistoricoCompraRapida();

  const itensCR = (AppState.listaAtiva || []).filter(i => i.compraRapida);
  let regAtivoIdx = AppState.historico.findIndex(c => c && c.origemCompraRapida && c.emAndamento);

  if (itensCR.length === 0) {
    if (regAtivoIdx !== -1) {
      AppState.historico[regAtivoIdx].emAndamento = false;
    }
    return;
  }

  let totalCR = 0;
  const itensHistCR = itensCR.map(it => {
    const precoUnit = (it.precoRegistradoMercado && Number(it.precoRegistradoMercado) > 0)
      ? Number(it.precoRegistradoMercado)
      : (Number(it.preco) || Number(it.ultimoPreco) || Number(it.precoMedioDF) || 0);
    const qtde = it.qtde || 1;
    const sub = qtde * precoUnit;
    totalCR += sub;
    return {
      id: it.id,
      nome: it.nome,
      qtde: qtde,
      preco: precoUnit,
      subtotal: sub,
      compraRapida: true
    };
  });

  const todosComprados = itensCR.every(i => i.comprado);
  const assinaturaAtual = gerarAssinaturaItensCompraRapida(itensHistCR);

  // Se não achou registro com emAndamento=true, mas estamos concluindo a compra (ou todos já foram marcados),
  // reaproveita o registro de Compra Rápida mais recente da mesma sessão em vez de criar duplicata!
  if (regAtivoIdx === -1) {
    const idxMesmaSessao = AppState.historico.findIndex(c => {
      if (!c || !(c.origemCompraRapida || (c.mercado && String(c.mercado).includes('Compra Rápida')))) return false;
      const diffMs = Math.abs(Date.now() - (new Date(c.data).getTime() || 0));
      if (gerarAssinaturaItensCompraRapida(c.itens) === assinaturaAtual && diffMs < 30 * 60 * 1000) return true;
      if ((concluirSessao || todosComprados || window._finalizandoCompraRapida) && diffMs < 30 * 60 * 1000) return true;
      return false;
    });
    if (idxMesmaSessao !== -1) {
      regAtivoIdx = idxMesmaSessao;
    }
  }

  if (regAtivoIdx !== -1) {
    const regAtivo = AppState.historico[regAtivoIdx];
    regAtivo.total = totalCR;
    regAtivo.itensQtd = itensHistCR.length;
    regAtivo.itens = itensHistCR;
    if (concluirSessao) {
      regAtivo.emAndamento = false;
    }
  } else if (!concluirSessao && !todosComprados && !window._finalizandoCompraRapida) {
    const novoIdHist = 'h_cr_' + Date.now();
    const novaCompraCR = {
      id: novoIdHist,
      data: new Date().toISOString(),
      mercado: '⚡ Compra Rápida',
      origemCompraRapida: true,
      emAndamento: true,
      total: totalCR,
      itensQtd: itensHistCR.length,
      itens: itensHistCR
    };
    AppState.historico.unshift(novaCompraCR);
    if (typeof comprasExpandidasIds !== 'undefined') {
      comprasExpandidasIds.add(novoIdHist);
    }
  }

  deduplicarHistoricoCompraRapida();
}

let timerDebounceEventoCR = null;

// Sincroniza imediatamente os cards checados/desmarcados com a Compra Rápida, Histórico e Nuvem (sem nunca alterar os itens da Lista de Compras normal!)
function aplicarCompraRapidaImediata(eventoAcao = null) {
  if (timerDebounceEventoCR) {
    clearTimeout(timerDebounceEventoCR);
    timerDebounceEventoCR = null;
  }

  const usuarioAtual = AppState.usuarioAtivo || 'Casa';
  const agora = Date.now();
  const nomesNovosParaNotificar = [];

  if (!(estadoCompraRapida.vistosSessaoIds instanceof Set)) {
    estadoCompraRapida.vistosSessaoIds = new Set();
  }

  // Não desmarca itens que já foram comprados no mercado pelo marido! Só desmarca itens não comprados que o usuário desmarcou aqui.
  (AppState.catalogo || []).forEach(prod => {
    const idStr = String(prod.id);
    if (prod.compraRapida && !prod.compradoCR && !estadoCompraRapida.selecionadosTemp.has(idStr)) {
      prod.compraRapida = false;
      registrarTimestampModificacaoItem(prod.id);
      registrarTimestampModificacaoItem('cr_item_' + prod.id);
    }
  });

  let offsetOrdem = 0;
  estadoCompraRapida.selecionadosTemp.forEach((dados, idStr) => {
    estadoCompraRapida.vistosSessaoIds.add(idStr);
    const prod = (AppState.catalogo || []).find(p => String(p.id) === idStr);
    if (prod) {
      const ehNovoEnvio = !dados.jaEstava || !!dados.novoEnvio;
      // IMPORTANTE: Não altera prod.selecionado nem prod.comprado nem prod.qtde da lista normal!
      prod.compraRapida = true;
      prod.compradoCR = false;
      prod.qtdeCR = dados.qtde || 1;
      if (prod.selecionado && !prod._compradoExplicitoListaNormal) {
        prod.comprado = false;
        prod.compradoPor = null;
        prod.compradoPorIcone = null;
        prod.compradoEm = null;
      }
      if (ehNovoEnvio) {
        if (!dados.timestampAtribuido) {
          dados.timestampAtribuido = agora + (++offsetOrdem);
        }
        prod.novoPedidoCasa = true;
        prod.adicionadoPorCR = usuarioAtual;
        prod.adicionadoEmCR = dados.timestampAtribuido;
        dados.adicionadoEmOriginal = dados.timestampAtribuido;
        dados.adicionadoPorOriginal = usuarioAtual;
        dados.jaEstava = true;
        dados.novoEnvio = false;
        const nomeCurto = (prod.nome || '').split('(')[0].trim();
        nomesNovosParaNotificar.push(`${nomeCurto} (${prod.qtdeCR}x)`);
      } else {
        prod.adicionadoPorCR = dados.adicionadoPorOriginal || prod.adicionadoPorCR || usuarioAtual;
        prod.adicionadoEmCR = dados.adicionadoEmOriginal || prod.adicionadoEmCR || 1;
      }
      registrarTimestampModificacaoItem(prod.id);
      registrarTimestampModificacaoItem('cr_item_' + prod.id);
    }
  });

  sincronizarListaAtivaComCatalogo();
  sincronizarCompraRapidaNoHistorico(false);

  // Dispara imediatamente o evento de sincronização APENAS com o último/único item marcado ou desmarcado!
  if (eventoAcao && eventoAcao.prod) {
    const nomeCurto = (eventoAcao.prod.nome || '').split('(')[0].trim();
    const q = eventoAcao.qtde || eventoAcao.prod.qtdeCR || 1;
    registrarEventoSincronizacao(eventoAcao.tipo || 'compra_rapida', [`${nomeCurto} (${q}x)`]);
  } else if (nomesNovosParaNotificar.length > 0) {
    const ultimoNome = nomesNovosParaNotificar[nomesNovosParaNotificar.length - 1];
    registrarEventoSincronizacao('compra_rapida', [ultimoNome]);
  }

  if (typeof forcarSincronizacaoImediataNuvem === 'function') {
    forcarSincronizacaoImediataNuvem();
  } else {
    salvarEstado(true);
  }
  atualizarBadgeCompraRapida();
  renderizarListaCompras();
  if (typeof renderizarHistorico === 'function') renderizarHistorico();
  atualizarContadorSidebarMontar();
}

function confirmarListaInteligenteCompraRapida() {
  const termo = (estadoCompraRapida.termoBusca || '').trim();
  if (!termo) return;

  const detectados = interpretarListaInteligenteCompraRapida(termo);

  if (detectados.length === 0) {
    adicionarItemDigitadoCompraRapida();
    return;
  }

  let adicionadosCount = 0;
  let ultimoProdAdicionado = null;
  let ultimaQtdeAdicionada = 1;
  detectados.forEach(d => {
    // Se digitou apenas "carnes", "verduras" ou "frutas", traz as 10 opções na tela sem marcar todas de uma vez!
    if (d.ehOpcaoGrupo) return;

    let prodAlvo = d.prod;
    if (!prodAlvo && d.nomeAvulso) {
      const novoId = 'cr_custom_' + Date.now() + '_' + Math.floor(Math.random() * 1000);
      prodAlvo = {
        id: novoId,
        nome: d.nomeAvulso,
        categoria: 'Diversos',
        icone: 'sacola',
        preco: 0,
        precoMedioDF: 0,
        ultimoPreco: 0,
        qtde: 1,
        qtdeCR: d.qtde || 1,
        selecionado: false,
        comprado: false,
        compraRapida: true,
        compradoCR: false
      };
      AppState.catalogo.unshift(prodAlvo);
    }

    if (prodAlvo) {
      const qUsar = d.qtde || 1;
      estadoCompraRapida.selecionadosTemp.set(String(prodAlvo.id), {
        id: prodAlvo.id,
        qtde: qUsar,
        novoEnvio: true
      });
      ultimoProdAdicionado = prodAlvo;
      ultimaQtdeAdicionada = qUsar;
      adicionadosCount++;
    }
  });

  if (adicionadosCount > 0) {
    aplicarCompraRapidaImediata(ultimoProdAdicionado ? { tipo: 'compra_rapida', prod: ultimoProdAdicionado, qtde: ultimaQtdeAdicionada } : null);
  }
  renderizarGridCompraRapida();
  atualizarRodapeModalCompraRapida();
}

// Microfone estilo WhatsApp para falar lista rápida ("arroz, feijão, pão, carne, verduras")
let recognizerCompraRapida = null;
let gravandoVozCompraRapida = false;
let timerSilencioVozCR = null;

function pararVozCompraRapida() {
  gravandoVozCompraRapida = false;
  if (timerSilencioVozCR) {
    clearTimeout(timerSilencioVozCR);
    timerSilencioVozCR = null;
  }
  const btnMic = document.getElementById('btn-mic-compra-rapida');
  if (btnMic) btnMic.classList.remove('gravando', 'ouvindo');
  const input = document.getElementById('input-busca-compra-rapida');
  if (input && input.placeholder.includes('Ouvindo')) {
    input.placeholder = 'Digite ou fale: arroz, feijão, pão, carne, verduras...';
  }
  if (recognizerCompraRapida) {
    try { recognizerCompraRapida.onend = null; recognizerCompraRapida.stop(); } catch (e) {}
    recognizerCompraRapida = null;
  }
}

function alternarVozCompraRapida(event) {
  if (event) {
    event.preventDefault();
    event.stopPropagation();
  }

  const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SpeechRecognition) {
    mostrarNotificacaoToast('ℹ️ O microfone requer navegador Google Chrome ou Microsoft Edge.');
    return;
  }

  if (gravandoVozCompraRapida) {
    pararVozCompraRapida();
    return;
  }

  // Cancela qualquer outro reconhecimento ativo na página para liberar o microfone
  if (typeof recognizerPreco !== 'undefined' && recognizerPreco) {
    try { recognizerPreco.abort(); } catch (e) {}
  }

  try {
    recognizerCompraRapida = new SpeechRecognition();
    recognizerCompraRapida.lang = 'pt-BR';
    recognizerCompraRapida.continuous = true;
    recognizerCompraRapida.interimResults = true;
    recognizerCompraRapida.maxAlternatives = 3;

    const btnMic = document.getElementById('btn-mic-compra-rapida');
    const input = document.getElementById('input-busca-compra-rapida');

    gravandoVozCompraRapida = true;
    if (btnMic) btnMic.classList.add('gravando', 'ouvindo');
    if (input) {
      input.value = '';
      input.placeholder = '🎙️ Ouvindo... Fale os itens (ex: arroz, feijão, pão)...';
    }
    mostrarNotificacaoToast('🎙️ Microfone ativo! Pode falar os itens...');

    recognizerCompraRapida.onresult = (ev) => {
      const partesFaladas = [];
      let teveFinal = false;

      for (let i = 0; i < ev.results.length; i++) {
        const trans = (ev.results[i][0].transcript || '')
          .replace(/[.,!?:;]+$/g, '')
          .trim();
        if (trans) {
          partesFaladas.push(trans);
        }
        if (ev.results[i].isFinal) {
          teveFinal = true;
        }
      }

      const transcricaoCompleta = partesFaladas.join(', ');
      if (input) {
        input.value = transcricaoCompleta;
      }
      filtrarItensCompraRapida(transcricaoCompleta);

      // Sempre que concluir um trecho falado, já marca automaticamente os itens detectados com check verde e joga na lista (exceto termos de grupo como carnes/verduras/frutas que trazem 10 opções para escolher)!
      if (teveFinal && estadoCompraRapida.itensInteligentesDetectados.length > 0) {
        let marcouAlgum = false;
        let ultimoProdFalado = null;
        let ultimaQtdeFalada = 1;
        estadoCompraRapida.itensInteligentesDetectados.forEach(d => {
          if (d.prod && !d.ehOpcaoGrupo) {
            const qUsar = d.qtde || d.prod.qtdeCR || 1;
            estadoCompraRapida.selecionadosTemp.set(String(d.prod.id), {
              id: d.prod.id,
              qtde: qUsar,
              novoEnvio: true
            });
            ultimoProdFalado = d.prod;
            ultimaQtdeFalada = qUsar;
            marcouAlgum = true;
          }
        });
        if (marcouAlgum) {
          aplicarCompraRapidaImediata(ultimoProdFalado ? { tipo: 'compra_rapida', prod: ultimoProdFalado, qtde: ultimaQtdeFalada } : null);
        }
        renderizarGridCompraRapida();
        atualizarRodapeModalCompraRapida();
      }

      if (timerSilencioVozCR) clearTimeout(timerSilencioVozCR);
      timerSilencioVozCR = setTimeout(() => {
        if (gravandoVozCompraRapida) {
          pararVozCompraRapida();
        }
      }, 3200);
    };

    recognizerCompraRapida.onerror = (e) => {
      console.warn('[Voz Compra Rápida] Erro:', e && e.error);
      if (e && (e.error === 'not-allowed' || e.error === 'service-not-allowed')) {
        mostrarNotificacaoToast('⚠️ Permissão do microfone bloqueada. Clique no cadeado na barra de endereço para permitir.');
      } else if (e && e.error === 'audio-capture') {
        mostrarNotificacaoToast('⚠️ Nenhum microfone encontrado no dispositivo.');
      } else if (e && e.error === 'no-speech') {
        mostrarNotificacaoToast('🎙️ Nenhuma fala detectada. Clique no microfone e fale próximo a ele.');
      }
      pararVozCompraRapida();
    };

    recognizerCompraRapida.onend = () => {
      if (gravandoVozCompraRapida) {
        pararVozCompraRapida();
      }
    };

    recognizerCompraRapida.start();
  } catch (e) {
    console.error('Erro ao iniciar microfone Compra Rápida:', e);
    pararVozCompraRapida();
  }
}

function filtrarItensCompraRapida(termo) {
  estadoCompraRapida.termoBusca = (termo || '').trim();
  const temTexto = estadoCompraRapida.termoBusca.length > 0;
  const btnLimpar = document.getElementById('btn-limpar-busca-compra-rapida');
  if (btnLimpar) {
    btnLimpar.style.display = temTexto ? 'flex' : 'none';
  }
  atualizarPreviewListaInteligenteCompraRapida();
  renderizarGridCompraRapida();
}

function limparBuscaCompraRapida() {
  const input = document.getElementById('input-busca-compra-rapida');
  if (input) input.value = '';
  filtrarItensCompraRapida('');
}

function obterProdutosFiltradosCompraRapida() {
  const catalogo = AppState.catalogo || [];
  const termo = (estadoCompraRapida.termoBusca || '').trim();
  const cat = estadoCompraRapida.categoriaFiltro;
  const favSet = obterSetFavoritosCompraRapida();
  let resultado = [];

  // Se há termo de busca (simples, com número antes/depois ou lista inteligente com vírgulas)
  if (termo.length > 0) {
    const detectados = estadoCompraRapida.itensInteligentesDetectados || [];
    const listaBusca = [];
    const vistos = new Set();

    // 1. Coloca no topo os produtos reconhecidos pela Lista Inteligente (incluindo as 10 opções de carnes, verduras ou frutas)
    detectados.forEach(d => {
      if (d.prod && !vistos.has(String(d.prod.id))) {
        listaBusca.push(d.prod);
        vistos.add(String(d.prod.id));
      }
    });

    // 2. Inclui os demais produtos que batem com cada termo limpo (exceto termos genéricos de grupo que já trouxeram de 8 a 10 opções)
    const subTermos = termo
      .split(/[,;\n]+|\s+e\s+/i)
      .map(s => normalizarTextoCR(extrairQtdeETermoCompraRapida(s).termoLimpo))
      .filter(s => s.length >= 2);

    if (subTermos.length > 0) {
      subTermos.forEach(normSub => {
        if (TERMOS_GRUPO_OPCOES_CR.has(normSub)) return;
        catalogo.forEach(p => {
          if (!vistos.has(String(p.id))) {
            if (normalizarTextoCR(p.nome).includes(normSub) || normalizarTextoCR(p.categoria).includes(normSub)) {
              listaBusca.push(p);
              vistos.add(String(p.id));
            }
          }
        });
      });
    }

    resultado = listaBusca.slice(0, 80);
  } else if (cat === 'cotidiano') {
    // Sem busca: aba 'cotidiano' mostra os selecionados + os vistos na sessão + todos os favoritados como Lista Rápida (⭐)
    const mapaCat = new Map();
    catalogo.forEach(p => mapaCat.set(String(p.id), p));

    const listaCotidiano = [];
    const adicionadosSet = new Set();

    // 1. Primeiro coloca os que já estão marcados para envio imediato
    estadoCompraRapida.selecionadosTemp.forEach((dados, idStr) => {
      const prod = mapaCat.get(idStr);
      if (prod && !adicionadosSet.has(idStr)) {
        listaCotidiano.push(prod);
        adicionadosSet.add(idStr);
      }
    });

    // 1.5 Mantém visíveis os itens marcados/desmarcados durante esta sessão para que todos vejam o card desmarcar em tempo real
    if (estadoCompraRapida.vistosSessaoIds instanceof Set) {
      estadoCompraRapida.vistosSessaoIds.forEach(idStr => {
        const prod = mapaCat.get(String(idStr));
        if (prod && !adicionadosSet.has(String(prod.id))) {
          listaCotidiano.push(prod);
          adicionadosSet.add(String(prod.id));
        }
      });
    }

    // 2. Depois todos os produtos favoritados na Lista Rápida (⭐)
    favSet.forEach(idStr => {
      const prod = mapaCat.get(String(idStr));
      if (prod && !adicionadosSet.has(String(prod.id))) {
        listaCotidiano.push(prod);
        adicionadosSet.add(String(prod.id));
      }
    });

    resultado = listaCotidiano;
  } else if (cat === 'padaria_cafe') {
    resultado = catalogo.filter(p =>
      p.categoria === 'Padaria e Lanches' ||
      (p.nome || '').toLowerCase().includes('café') ||
      (p.nome || '').toLowerCase().includes('achocolatado')
    );
  } else if (cat === 'laticinios') {
    resultado = catalogo.filter(p => p.categoria === 'Laticínios e Frios');
  } else if (cat === 'hortifruti') {
    resultado = catalogo.filter(p => p.categoria === 'Hortifrúti');
  } else if (cat === 'mistura') {
    resultado = catalogo.filter(p => p.categoria === 'Carnes e Proteínas');
  } else if (cat === 'basicos') {
    resultado = catalogo.filter(p => p.categoria === 'Básicos e Grãos');
  } else if (cat === 'higiene_limpeza') {
    resultado = catalogo.filter(p => p.categoria === 'Higiene' || p.categoria === 'Limpeza');
  } else if (cat === 'bebidas') {
    resultado = catalogo.filter(p => p.categoria === 'Bebidas');
  } else if (cat === 'todos') {
    resultado = [...catalogo];
  } else {
    resultado = catalogo.filter(p => p.categoria === cat);
  }

  return [...resultado].sort((a, b) => (a.nome || '').localeCompare(b.nome || '', 'pt-BR', { sensitivity: 'base' }));
}

// Formata o nome do card na Compra Rápida com no máximo 2 palavras principais + 3ª palavra (medida/kilo) + "...."
// Ex: "Macarrão Espaguete 500g....", "Banana Prata kilo....", "Café Torrado 500g...."
function formatarNomeCardCompraRapida(nomeOriginal) {
  if (!nomeOriginal) return '';
  const bruto = String(nomeOriginal).trim();

  // 1. Detecta medida/unidade para a 3ª palavra
  let terceiraPalavra = '';
  if (/\(\s*kg\s*\)/i.test(bruto) || /\b(?:por\s+)?kg\b/i.test(bruto) && !/\b\d+\s*kg\b/i.test(bruto)) {
    terceiraPalavra = 'kilo';
  } else {
    const matchMedida = bruto.match(/\b(\d+(?:[.,]\d+)?\s*(?:kg|kilo|g|gr|mg|ml|l|lt|un|und|dz))\b/i);
    if (matchMedida) {
      terceiraPalavra = matchMedida[1].replace(/\s+/g, '');
    } else if (/\bkilo\b/i.test(bruto)) {
      terceiraPalavra = 'kilo';
    } else if (/\(\s*unidade\s*\)|\bunidade\b/i.test(bruto)) {
      terceiraPalavra = 'un';
    }
  }

  // 2. Extrai no máximo 2 palavras principais do nome (sem parênteses e sem preposições/embalagens)
  const semParenteses = bruto
    .replace(/\([^)]*\)/g, ' ')
    .replace(/\[[^\]]*\]/g, ' ')
    .replace(/\b\d+(?:[.,]\d+)?\s*(?:kg|kilo|g|gr|mg|ml|l|lt|un|und|dz)\b/gi, ' ')
    .replace(/[\/,-]+/g, ' ')
    .trim();

  const ignorar = new Set([
    'de', 'da', 'do', 'das', 'dos', 'com', 'sem', 'e', 'ou', 'em', 'no', 'na', 'nos', 'nas',
    'para', 'por', 'ao', 'aos', 'a', 'o', 'as', 'os', 'tipo', 'c', 'pct', 'pacote', 'caixa',
    'bandeja', 'garrafa', 'pote', 'lata', 'saco', 'fardo', 'vidro', 'rolo', 'folha', 'unidade',
    'un', 'und', 'kg', 'kilo'
  ]);

  const palavrasValidas = semParenteses
    .split(/\s+/)
    .map(p => p.replace(/^[.,;:!?]+|[.,;:!?]+$/g, ''))
    .filter(p => p.length > 1 && !ignorar.has(p.toLowerCase()) && !/^\d+$/.test(p));

  const duasPrimeiras = palavrasValidas.slice(0, 2);
  if (!terceiraPalavra && palavrasValidas.length >= 3) {
    terceiraPalavra = palavrasValidas[2];
  }

  const base = duasPrimeiras.length > 0 ? duasPrimeiras.join(' ') : bruto.split(/\s+/).slice(0, 2).join(' ');
  const finalTxt = terceiraPalavra ? `${base} ${terceiraPalavra}` : base;
  return `${finalTxt.replace(/\.+$/, '')}....`;
}

function renderizarGridCompraRapida() {
  const grid = document.getElementById('grid-itens-compra-rapida');
  if (!grid) return;

  const produtos = obterProdutosFiltradosCompraRapida();
  const termo = (estadoCompraRapida.termoBusca || '').trim();
  const favSet = obterSetFavoritosCompraRapida();
  const detectadosLista = estadoCompraRapida.itensInteligentesDetectados || [];
  const detectadosSet = new Set(
    detectadosLista
      .map(d => d && d.prod ? String(d.prod.id) : '')
      .filter(Boolean)
  );
  // Opções trazidas por termos genéricos ("carnes", "verduras", "frutas") não exibem qtde verde até serem escolhidas
  const opcoesGrupoSemQtdeSet = new Set(
    detectadosLista
      .filter(d => d && d.prod && d.ehOpcaoGrupo)
      .map(d => String(d.prod.id))
  );

  if (produtos.length === 0) {
    grid.innerHTML = `
      <div class="compra-rapida-empty-search">
        <p>Nenhum produto encontrado para "<strong>${escapeHtml(termo)}</strong>".</p>
        <button type="button" class="btn-criar-avulso-compra-rapida" onclick="confirmarListaInteligenteCompraRapida()">
          + Adicionar "${escapeHtml(termo)}" em Favor Comprar
        </button>
      </div>
    `;
    return;
  }

  grid.innerHTML = produtos.map(prod => {
    const idStr = String(prod.id);
    const selecionadoObj = estadoCompraRapida.selecionadosTemp.get(idStr);
    const estaMarcado = !!selecionadoObj;
    const ehFiltradoTopo = estaMarcado || detectadosSet.has(idStr);
    const qtdeDigitada = estadoCompraRapida.qtdesDigitadasPorId && estadoCompraRapida.qtdesDigitadasPorId.get(idStr);
    const qtde = qtdeDigitada || (selecionadoObj ? (selecionadoObj.qtde || 1) : (prod.qtdeCR || 1));
    const qtdeFmt = String(qtde).padStart(2, '0');
    const mostrarQtdeVerde = estaMarcado || !!qtdeDigitada || !opcoesGrupoSemQtdeSet.has(idStr);
    const ehFavRapida = favSet.has(idStr);
    const nomeCurto3Palavras = formatarNomeCardCompraRapida(prod.nome);

    const svgIcone = (typeof obterIcone2D === 'function')
      ? obterIcone2D(prod.nome, prod.icone)
      : '🛒';

    return `
      <div class="card-item-compra-rapida ${estaMarcado ? 'selecionado-urgente' : ''} ${ehFiltradoTopo ? 'item-filtrado-bold' : ''}"
           onclick="alternarItemCompraRapida('${escapeHtml(idStr)}', event)">
        <div class="card-cr-topo">
          <div class="card-cr-icone">${svgIcone}</div>
          <div class="card-cr-linha-nome-qtde">
            <span class="card-cr-nome" title="${escapeHtml(prod.nome)}">${escapeHtml(nomeCurto3Palavras)}</span>
          </div>
          <div class="card-cr-contador" onclick="event.stopPropagation()">
            <button type="button" class="qtde-num-slider qtde-num-slider-cr" data-slider-id="${escapeHtml(idStr)}"
                    onpointerdown="iniciarSliderQtdeMontar('${escapeHtml(idStr)}', this, event, 'cr')"
                    onclick="event.stopPropagation()"
                    title="Toque para ajustar a quantidade (arraste para a direita para aumentar)">${qtde}</button>
          </div>
          <button type="button"
                  class="btn-fav-cotidiano-cr ${ehFavRapida ? 'ativo' : ''}"
                  onclick="alternarFavoritoCompraRapida('${escapeHtml(idStr)}', event)"
                  title="${ehFavRapida ? 'Pertence à Lista Rápida (Clique para desafavoritar)' : 'Favoritar para aparecer na Lista Rápida do Cotidiano'}">
            ★
          </button>
        </div>
      </div>
    `;
  }).join('');
}

function alternarItemCompraRapida(prodId, event) {
  if (event) event.stopPropagation();
  const idStr = String(prodId);
  const prod = (AppState.catalogo || []).find(p => String(p.id) === idStr);
  let eventoAcao = null;

  if (estadoCompraRapida.selecionadosTemp.has(idStr)) {
    const itemAntigo = estadoCompraRapida.selecionadosTemp.get(idStr);
    const qtdeAntiga = (itemAntigo && itemAntigo.qtde) || (prod && prod.qtdeCR) || 1;
    estadoCompraRapida.selecionadosTemp.delete(idStr);
    if (prod) {
      eventoAcao = { tipo: 'desistiu_cr', prod, qtde: qtdeAntiga };
    }
  } else {
    const qtdeDigitada = estadoCompraRapida.qtdesDigitadasPorId && estadoCompraRapida.qtdesDigitadasPorId.get(idStr);
    const qtdeUsar = qtdeDigitada || ((prod && prod.qtdeCR) ? prod.qtdeCR : 1);
    estadoCompraRapida.selecionadosTemp.set(idStr, {
      id: prod ? prod.id : prodId,
      qtde: qtdeUsar,
      novoEnvio: true
    });
    if (prod) {
      eventoAcao = { tipo: 'compra_rapida', prod, qtde: qtdeUsar };
    }
  }

  aplicarCompraRapidaImediata(eventoAcao);
  renderizarGridCompraRapida();
  atualizarRodapeModalCompraRapida();
}

function ciclarQtdeCompraRapida(prodId, event) {
  if (event) {
    event.stopPropagation();
    event.preventDefault();
  }
  const idStr = String(prodId);
  const prod = (AppState.catalogo || []).find(p => String(p.id) === idStr);
  let itemObj = estadoCompraRapida.selecionadosTemp.get(idStr);

  if (!itemObj) {
    const baseQtde = (estadoCompraRapida.qtdesDigitadasPorId && estadoCompraRapida.qtdesDigitadasPorId.get(idStr)) || ((prod && prod.qtdeCR) ? prod.qtdeCR : 1);
    const qtdeInicial = baseQtde + 1;
    itemObj = {
      id: prod ? prod.id : prodId,
      qtde: qtdeInicial > 10 ? 1 : qtdeInicial,
      novoEnvio: true
    };
    estadoCompraRapida.selecionadosTemp.set(idStr, itemObj);
  } else {
    let novaQtde = (itemObj.qtde || 1) + 1;
    if (novaQtde > 10) novaQtde = 1;
    itemObj.qtde = novaQtde;
    itemObj.novoEnvio = true;
  }

  if (estadoCompraRapida.qtdesDigitadasPorId) {
    estadoCompraRapida.qtdesDigitadasPorId.set(idStr, itemObj.qtde);
  }
  if (prod) prod.qtdeCR = itemObj.qtde;
  aplicarCompraRapidaImediata(prod ? { tipo: 'compra_rapida', prod, qtde: itemObj.qtde } : null);
  renderizarGridCompraRapida();
  atualizarRodapeModalCompraRapida();
}

function alterarQtdeCompraRapida(prodId, delta, event) {
  if (event) {
    event.stopPropagation();
    event.preventDefault();
  }
  const idStr = String(prodId);
  const prod = (AppState.catalogo || []).find(p => String(p.id) === idStr);
  let itemObj = estadoCompraRapida.selecionadosTemp.get(idStr);

  const baseQtde = itemObj
    ? (itemObj.qtde || 1)
    : ((estadoCompraRapida.qtdesDigitadasPorId && estadoCompraRapida.qtdesDigitadasPorId.get(idStr)) || ((prod && prod.qtdeCR) ? prod.qtdeCR : 1));

  let novaQtde = baseQtde + delta;
  if (novaQtde < 1) novaQtde = 1;

  if (!itemObj) {
    itemObj = {
      id: prod ? prod.id : prodId,
      qtde: novaQtde,
      novoEnvio: true
    };
    estadoCompraRapida.selecionadosTemp.set(idStr, itemObj);
  } else {
    itemObj.qtde = novaQtde;
    itemObj.novoEnvio = true;
  }

  if (estadoCompraRapida.qtdesDigitadasPorId) {
    estadoCompraRapida.qtdesDigitadasPorId.set(idStr, novaQtde);
  }
  if (prod) prod.qtdeCR = novaQtde;

  aplicarCompraRapidaImediata(prod ? { tipo: 'compra_rapida', prod, qtde: novaQtde } : null);
  renderizarGridCompraRapida();
  atualizarRodapeModalCompraRapida();
}

function adicionarItemDigitadoCompraRapida() {
  const input = document.getElementById('input-busca-compra-rapida');
  const textoBruto = input ? input.value.trim() : '';
  if (!textoBruto) {
    if (input) input.focus();
    return;
  }

  const { qtde, termoLimpo } = extrairQtdeETermoCompraRapida(textoBruto);
  const nomeBusca = termoLimpo || textoBruto;

  let prodExistente = (AppState.catalogo || []).find(
    p => (p.nome || '').toLowerCase().trim() === nomeBusca.toLowerCase()
  );

  if (!prodExistente) {
    const novoId = 'cr_custom_' + Date.now();
    prodExistente = {
      id: novoId,
      nome: nomeBusca.charAt(0).toUpperCase() + nomeBusca.slice(1),
      categoria: 'Diversos',
      icone: 'sacola',
      preco: 0,
      precoMedioDF: 0,
      ultimoPreco: 0,
      qtde: 1,
      qtdeCR: qtde || 1,
      selecionado: false,
      comprado: false,
      compraRapida: true,
      compradoCR: false
    };
    AppState.catalogo.unshift(prodExistente);
  }

  const qUsar = qtde || 1;
  estadoCompraRapida.selecionadosTemp.set(String(prodExistente.id), {
    id: prodExistente.id,
    qtde: qUsar,
    novoEnvio: true
  });

  aplicarCompraRapidaImediata({ tipo: 'compra_rapida', prod: prodExistente, qtde: qUsar });
  limparBuscaCompraRapida();
  renderizarGridCompraRapida();
  atualizarRodapeModalCompraRapida();
  mostrarNotificacaoToast(`✓ "${prodExistente.nome}" (${String(qUsar).padStart(2, '0')}) marcado em Favor Comprar!`);
}

function limparTodosCompraRapida() {
  let ultimoDesmarcado = null;
  let ultimaQtde = 1;
  estadoCompraRapida.selecionadosTemp.forEach((dados, idStr) => {
    const p = (AppState.catalogo || []).find(x => String(x.id) === idStr);
    if (p) {
      ultimoDesmarcado = p;
      ultimaQtde = dados.qtde || p.qtdeCR || 1;
    }
  });
  estadoCompraRapida.selecionadosTemp.clear();
  if (Array.isArray(AppState.historico)) {
    AppState.historico = AppState.historico.filter(c => !(c && c.origemCompraRapida && c.emAndamento));
  }
  aplicarCompraRapidaImediata(ultimoDesmarcado ? { tipo: 'desistiu_cr', prod: ultimoDesmarcado, qtde: ultimaQtde } : null);
  renderizarGridCompraRapida();
  atualizarRodapeModalCompraRapida();
}

function atualizarRodapeModalCompraRapida() {
  const count = estadoCompraRapida.selecionadosTemp.size;
  const chipsContainer = document.getElementById('compra-rapida-resumo-chips');
  const btnLimpar = document.getElementById('btn-limpar-compra-rapida') || document.getElementById('btn-limpar-selecao-compra-rapida');
  const btnEnviar = document.getElementById('btn-enviar-compra-rapida');

  if (chipsContainer) {
    chipsContainer.innerHTML = '';
    chipsContainer.style.display = 'none';
  }
  if (btnLimpar) {
    btnLimpar.style.display = count > 0 ? 'inline-flex' : 'none';
  }
  if (btnEnviar) {
    btnEnviar.textContent = 'Adicionar à Compra Rápida';
  }
}

function enviarAvisoCompraRapida() {
  if (timerDebounceEventoCR) {
    clearTimeout(timerDebounceEventoCR);
    timerDebounceEventoCR = null;
  }

  const usuarioAtual = AppState.usuarioAtivo || 'Casa';
  const agora = Date.now();
  const nomesAdicionados = [];
  const todosNomesSelecionados = [];

  // Se o usuário digitou algo no campo e clicou direto em FAVOR COMPRAR sem apertar Enter, processa também!
  if ((estadoCompraRapida.termoBusca || '').trim().length > 0 && estadoCompraRapida.selecionadosTemp.size === 0) {
    confirmarListaInteligenteCompraRapida();
  }

  // 1. Desmarca flag compraRapida apenas dos itens NÃO comprados que foram removidos da seleção rápida
  (AppState.catalogo || []).forEach(prod => {
    const idStr = String(prod.id);
    if (prod.compraRapida && !prod.compradoCR && !estadoCompraRapida.selecionadosTemp.has(idStr)) {
      prod.compraRapida = false;
      registrarTimestampModificacaoItem(prod.id);
      registrarTimestampModificacaoItem('cr_item_' + prod.id);
    }
  });

  // 2. Marca todos os itens escolhidos na Compra Rápida como compraRapida = true (sem afetar prod.selecionado da Lista de Compras!)
  let offsetOrdem = 0;
  estadoCompraRapida.selecionadosTemp.forEach((dados, idStr) => {
    const prod = (AppState.catalogo || []).find(p => String(p.id) === idStr);
    if (prod) {
      const ehNovoEnvio = !dados.jaEstava || !!dados.novoEnvio;
      prod.compraRapida = true;
      prod.compradoCR = false;
      prod.qtdeCR = dados.qtde || 1;
      if (prod.selecionado && !prod._compradoExplicitoListaNormal) {
        prod.comprado = false;
        prod.compradoPor = null;
        prod.compradoPorIcone = null;
        prod.compradoEm = null;
      }

      const nomeCurto = (prod.nome || '').split('(')[0].trim();
      const labelItem = `${nomeCurto} (${prod.qtdeCR}x)`;
      todosNomesSelecionados.push(labelItem);

      if (ehNovoEnvio) {
        const tsNovo = dados.timestampAtribuido || (agora + (++offsetOrdem));
        dados.timestampAtribuido = tsNovo;
        prod.novoPedidoCasa = true;
        prod.adicionadoPorCR = usuarioAtual;
        prod.adicionadoEmCR = tsNovo;
        dados.jaEstava = true;
        dados.novoEnvio = false;
        nomesAdicionados.push(labelItem);
      } else {
        prod.adicionadoPorCR = dados.adicionadoPorOriginal || prod.adicionadoPorCR || usuarioAtual;
        prod.adicionadoEmCR = dados.adicionadoEmOriginal || prod.adicionadoEmCR || 1;
      }
      registrarTimestampModificacaoItem(prod.id);
      registrarTimestampModificacaoItem('cr_item_' + prod.id);
    }
  });

  // 3. Sincroniza listaAtiva com o catálogo (mantendo Lista de Compras e Compra Rápida independentes)
  sincronizarListaAtivaComCatalogo();

  // 4. Garante gravação da Lista Rápida no Histórico e envia o aviso flutuante APENAS do último item adicionado
  sincronizarCompraRapidaNoHistorico(false);
  const listaBase = nomesAdicionados.length > 0 ? nomesAdicionados : todosNomesSelecionados;
  const listaParaNotificar = listaBase.length > 0 ? [listaBase[listaBase.length - 1]] : [];
  if (listaParaNotificar.length > 0) {
    registrarEventoSincronizacao('compra_rapida', listaParaNotificar);
  }

  if (typeof forcarSincronizacaoImediataNuvem === 'function') {
    forcarSincronizacaoImediataNuvem();
  } else {
    salvarEstado(true);
  }

  fecharModalCompraRapida();
  atualizarBadgeCompraRapida();
  renderizarTudo();
  atualizarContadorSidebarMontar();

  if (listaBase.length > 0) {
    if (typeof navegarParaAba === 'function') {
      navegarParaAba('lista');
    }
    irParaInicioCompraRapida();
    if (typeof tocarAvisoSonoroCompraRapida === 'function') {
      tocarAvisoSonoroCompraRapida();
    }
    mostrarNotificacaoToast(`⚡ FAVOR COMPRAR!! (${listaBase.length} ${listaBase.length === 1 ? 'item adicionado' : 'itens adicionados'} no início de COMPRAR)!`);
  } else {
    renderizarListaCompras();
    mostrarNotificacaoToast('⚡ Compra Rápida atualizada.');
  }
}

// Quando clicar em COMPRAR (que está piscando) ou no banner de Compra Rápida, abre no início de tudo!
function irParaInicioCompraRapida() {
  const temUrgentes = (AppState.listaAtiva || []).some(i => i.compraRapida && !i.comprado);
  if (!temUrgentes) return;

  if (AppState.filtroCategoria && AppState.filtroCategoria !== 'todas') {
    AppState.filtroCategoria = 'todas';
    renderizarListaCompras();
  }

  setTimeout(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    const containers = [
      document.querySelector('.layout-geral-app'),
      document.getElementById('view-lista'),
      document.querySelector('#lista-compras-container .mcol-tabela-scroll'),
      document.querySelector('.mcol-tabela-scroll')
    ];
    containers.forEach(el => {
      if (el) el.scrollTop = 0;
    });

    const trTopo = document.getElementById('secao-topo-compra-rapida');
    if (trTopo) {
      trTopo.classList.add('flash-destaque-inicio');
      setTimeout(() => trTopo.classList.remove('flash-destaque-inicio'), 1800);
    }
  }, 60);
}

function dispensarDestaqueItemCompraRapida(id) {
  const item = (AppState.listaAtiva || []).find(i => String(i.id) === String(id));
  if (item) {
    const qtdeRemovida = item.qtde || 1;
    const nomeCurto = (item.nome || '').split('(')[0].trim();
    const cat = (AppState.catalogo || []).find(c => String(c.id) === String(id) || String(c.id) === String(item.catalogoId));
    if (cat) {
      cat.compraRapida = false;
      cat.compradoCR = false;
      cat.precoRegistradoCR = 0;
      cat.novoPedidoCasa = false;
      if (cat.selecionado && !cat._compradoExplicitoListaNormal) {
        cat.comprado = false;
        cat.compradoPor = null;
        cat.compradoPorIcone = null;
        cat.compradoEm = null;
      }
      if (typeof estadoCompraRapida !== 'undefined' && estadoCompraRapida.selecionadosTemp) {
        estadoCompraRapida.selecionadosTemp.delete(String(cat.id));
      }
      registrarTimestampModificacaoItem(cat.id);
      registrarTimestampModificacaoItem('cr_item_' + cat.id);
    }
    registrarTimestampModificacaoItem(item.id);
    registrarEventoSincronizacao('desistiu_cr', [`${nomeCurto} (${qtdeRemovida}x)`]);
    sincronizarListaAtivaComCatalogo();
    if (typeof forcarSincronizacaoImediataNuvem === 'function') {
      forcarSincronizacaoImediataNuvem();
    } else {
      salvarEstado(true);
    }
    atualizarBadgeCompraRapida();
    renderizarListaCompras();
  }
}

let timerModalzinhoCompraFinalizada = null;

function exibirModalzinhoCompraFinalizada() {
  let overlay = document.getElementById('modalzinho-compra-finalizada');
  if (!overlay) {
    overlay = document.createElement('div');
    overlay.id = 'modalzinho-compra-finalizada';
    overlay.className = 'modalzinho-compra-finalizada-overlay';
    overlay.innerHTML = `
      <div class="modalzinho-compra-finalizada-box">
        <div class="modalzinho-compra-finalizada-icone">✓</div>
        <div class="modalzinho-compra-finalizada-titulo">Compra finalizada!</div>
      </div>
    `;
    document.body.appendChild(overlay);
  } else {
    const tituloEl = overlay.querySelector('.modalzinho-compra-finalizada-titulo');
    if (tituloEl) tituloEl.textContent = 'Compra finalizada!';
  }
  overlay.classList.remove('saindo');
  overlay.style.display = 'flex';
  requestAnimationFrame(() => {
    overlay.classList.add('visivel');
  });
}

function finalizarBlocoCompraRapidaAutomatico() {
  window._finalizandoCompraRapida = true;

  // Garante imediatamente que nenhum produto da Compra Rápida contamine o estado de concluído da Lista Normal
  const idsCRAtuais = new Set(
    (AppState.listaAtiva || [])
      .filter(i => i.compraRapida || String(i.id).startsWith('cr_item_'))
      .map(i => String(i.catalogoId || String(i.id).replace(/^cr_item_/, '')))
  );
  (AppState.catalogo || []).forEach(c => {
    if ((c.compraRapida || idsCRAtuais.has(String(c.id))) && c.selecionado && !c._compradoExplicitoListaNormal) {
      c.comprado = false;
      c.compradoPor = null;
      c.compradoPorIcone = null;
      c.compradoEm = null;
      registrarTimestampModificacaoItem(c.id);
    }
    if (c.compraRapida || idsCRAtuais.has(String(c.id))) {
      registrarTimestampModificacaoItem('cr_item_' + c.id);
    }
  });

  // 1. Atualiza a sessão existente da Compra Rápida no Histórico (mantendo a mesma sessão ativa durante o modalzinho)
  sincronizarCompraRapidaNoHistorico(false);

  // 2. Exibe o modalzinho "Compra finalizada!"
  exibirModalzinhoCompraFinalizada();

  if (timerModalzinhoCompraFinalizada) {
    clearTimeout(timerModalzinhoCompraFinalizada);
  }

  // 3. Some em seguida, consolida a sessão no Histórico (emAndamento = false) e limpa APENAS o bloco concluído de FAVOR COMPRAR!!
  timerModalzinhoCompraFinalizada = setTimeout(() => {
    const overlay = document.getElementById('modalzinho-compra-finalizada');
    if (overlay) {
      overlay.classList.add('saindo');
      setTimeout(() => {
        overlay.classList.remove('visivel', 'saindo');
        overlay.style.display = 'none';
      }, 240);
    }

    sincronizarCompraRapidaNoHistorico(true);

    const idsConcluidos = new Set(
      (AppState.listaAtiva || [])
        .filter(i => i.compraRapida || String(i.id).startsWith('cr_item_'))
        .map(i => String(i.catalogoId || String(i.id).replace(/^cr_item_/, '')))
    );

    (AppState.catalogo || []).forEach(c => {
      if (c.compraRapida || idsConcluidos.has(String(c.id))) {
        c.compraRapida = false;
        c.compradoCR = false;
        c.compradoPorCR = null;
        c.compradoPorIconeCR = null;
        c.compradoEmCR = null;
        c.precoRegistradoCR = 0;
        c.qtdeCR = 1;
        c.novoPedidoCasa = false;
        // Garante que se o item também estiver na Lista de Compras normal ainda não comprada, jamais fique marcado como concluído
        if (c.selecionado && !c._compradoExplicitoListaNormal) {
          c.comprado = false;
          c.compradoPor = null;
          c.compradoPorIcone = null;
          c.compradoEm = null;
        }
        registrarTimestampModificacaoItem(c.id);
        registrarTimestampModificacaoItem('cr_item_' + c.id);
      }
    });

    if (estadoCompraRapida && estadoCompraRapida.selecionadosTemp) {
      estadoCompraRapida.selecionadosTemp.clear();
    }

    sincronizarListaAtivaComCatalogo();
    window._finalizandoCompraRapida = false;
    salvarEstado(true);
    if (typeof forcarSincronizacaoImediataNuvem === 'function') {
      forcarSincronizacaoImediataNuvem();
    }
    atualizarBadgeCompraRapida();
    renderizarListaCompras();
    atualizarCardResumo();
    atualizarContadorSidebarMontar();
    if (typeof renderizarHistorico === 'function') renderizarHistorico();
  }, 3000);
}

function dispensarDestaquesCompraRapida() {
  finalizarBlocoCompraRapidaAutomatico();
}

function atualizarBadgeCompraRapida() {
  const qtdUrgentes = (AppState.listaAtiva || []).filter(i => i.compraRapida && !i.comprado).length;
  const temUrgente = qtdUrgentes > 0;

  // Atualiza a bolinha vermelha / contador no ícone do atalho no celular (App Badging API)
  atualizarBadgeAtalhoCelular(qtdUrgentes);

  // Badges nos botões COMPRA RÁPIDA (PC e Mobile)
  const badgeSidebar = document.getElementById('sidebar-compra-rapida-badge');
  if (badgeSidebar) {
    badgeSidebar.textContent = qtdUrgentes;
    badgeSidebar.style.display = temUrgente ? 'inline-flex' : 'none';
  }

  const badgeMobile = document.getElementById('mobile-nav-badge-compra-rapida');
  if (badgeMobile) {
    badgeMobile.textContent = qtdUrgentes;
    badgeMobile.style.display = temUrgente ? 'inline-flex' : 'none';
  }

  // Piscando em COMPRAR (PC e Mobile) para avisar que tem Compra Rápida no início!
  const btnComprarPC = document.getElementById('btn-nav-comprar');
  const badgeComprarPC = document.getElementById('badge-piscando-comprar-pc');
  if (btnComprarPC) {
    btnComprarPC.classList.toggle('tem-compra-rapida-piscando', temUrgente);
  }
  if (badgeComprarPC) {
    badgeComprarPC.textContent = `⚡ ${qtdUrgentes}`;
    badgeComprarPC.style.display = temUrgente ? 'inline-flex' : 'none';
  }

  const btnComprarMobile = document.getElementById('mobile-nav-btn-comprar') || document.querySelector('.mobile-nav-btn[data-aba="lista"]');
  const badgeComprarMobile = document.getElementById('badge-piscando-comprar-mobile');
  if (btnComprarMobile) {
    btnComprarMobile.classList.toggle('tem-compra-rapida-piscando', temUrgente);
  }
  if (badgeComprarMobile) {
    badgeComprarMobile.textContent = `⚡${qtdUrgentes}`;
    badgeComprarMobile.style.display = temUrgente ? 'inline-flex' : 'none';
  }
}




