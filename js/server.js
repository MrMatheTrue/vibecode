// server.js
const express = require('express');
const cors = require('cors');
const path = require('path');
const Groq = require('groq-sdk'); // Adicionado para usar a API Groq
require('dotenv').config({ path: path.join(__dirname, '.env') }); // Carrega as variáveis de ambiente do arquivo .env

const app = express();
const port = 3000;

// Configurar o Express para receber JSON com limite aumentado para suportar imagens/código grande
app.use(express.json({ limit: '50mb' }));
app.use(cors());

// Configuração da API do Groq
const groq = new Groq({
    apiKey: process.env.GROQ_API_KEY
});

// Verifica se a chave da API foi carregada
if (!process.env.GROQ_API_KEY) { // Alterado para verificar diretamente process.env.GROQ_API_KEY
    console.error("Erro: GROQ_API_KEY não está configurada no arquivo .env. Certifique-se de ter um arquivo .env na pasta 'js' com GROQ_API_KEY=SUA_CHAVE_AQUI.");
    process.exit(1); // Sai do processo se a chave não estiver configurada
}

// Configura o CORS para permitir requisições do frontend
app.use(cors());

// Configura o Express para parsear JSON no corpo das requisições
// Aumenta o limite para lidar com possíveis dados de imagens Base64 grandes
app.use(express.json({ limit: '50mb' }));

// Rota para gerar ou atualizar a landing page
app.post('/generate-landing-page', async (req, res) => {
    const { userPrompt, existingCode, images } = req.body;

    if (!userPrompt) {
        return res.status(400).json({ error: "O prompt do usuário é obrigatório." });
    }

    // Constrói a parte das imagens para o prompt da IA (USANDO PLACEHOLDERS)
    let imagesPrompt = '';
    if (images && images.length > 0) {
        imagesPrompt = 'O usuário fez upload de imagens. Use EXATAMENTE os seguintes códigos de placeholder no atributo `src` das tags `<img>` ou `background-image` onde a imagem deve aparecer. NÃO invente URLs. O frontend fará a substituição pela imagem real:\n';
        images.forEach((img, index) => {
            // Envia apenas metadados e o placeholder, NÃO o base64
            imagesPrompt += `- Placeholder: [[IMG_${index}]] (Descrição/Nome: ${img.filename})\n`;
        });
        imagesPrompt += '\nExemplo de uso: <img src="[[IMG_0]]" alt="Imagem do usuário">\n';
    }

    // O prompt de sistema completo
    // Escapando as crases e cifrões dentro do template literal para evitar SyntaxError
    const systemPrompt = `Você é um assistente de IA de ponta, especializado na criação de landing pages excepcionalmente modernas. 
    
    IMPORTANTE SOBRE IMAGENS:
    Se o usuário fornecer imagens, você RECEBERÁ placeholders no formato [[IMG_X]].
    Você DEVE usar esses placeholders exatos no seu código HTML/CSS.
    NÃO tente gerar base64 ou URLs fictícias.
    Use: <img src="[[IMG_0]]" class="..."> ou background-image: url('[[IMG_0]]');

    Diretrizes de Design:
    1. Estilo Contemporâneo: Designs limpos, grids modernos, vidro (glassmorphism), sombras suaves.
    2. Cores: Use a paleta do usuário ou crie uma moderna (Dark Mode, Neon Accents).
    3. Layout: Totalmente responsivo e mobile-first.
    4. GrapesJS Friendly: Gere HTML limpo que funcione bem em editores visuais.

    Sua resposta deve ser APENAS o código HTML completo. O CSS deve estar em <style>. SEM explicações.`;

    let messages = [
        {
            role: "system",
            content: systemPrompt
        }
    ];

    // Se houver código existente, adicione-o como contexto para a IA
    if (existingCode) {
        messages.push({
            role: "user",
            content: `Com base no seguinte código HTML/CSS/JS da landing page atual, por favor, faça as seguintes modificações ou adições: ${userPrompt}\n\nCódigo atual:\n\`\`\`html\n${existingCode}\n\`\`\`\n\n${imagesPrompt}`
        });
    } else {
        messages.push({
            role: "user",
            content: `${userPrompt}\n\n${imagesPrompt}`
        });
    }

    try {
        const response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
            method: 'POST',
            headers: {
                'Authorization': `Bearer ${process.env.GROQ_API_KEY}`,
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                model: "llama-3.3-70b-versatile", // Modelo de alto contexto
                messages: messages,
                temperature: 0.7,
                max_completion_tokens: 8000, // Aumentado para suportar respostas longas
            })
        });

        if (!response.ok) {
            const errorData = await response.json();
            // Log mais detalhado da resposta de erro da Groq
            console.error("Resposta de erro da API Groq:", JSON.stringify(errorData, null, 2));
            throw new Error(`Erro da API Groq: ${response.status} - ${errorData.message || JSON.stringify(errorData)}`);
        }

        const data = await response.json();
        const generatedCode = data.choices[0].message.content;
        res.json({ code: generatedCode });

    } catch (error) {
        console.error("Erro ao gerar código da landing page:", error);
        res.status(500).json({ error: "Erro interno do servidor ao gerar a landing page." });
    }
});

// Inicia o servidor na porta definida
app.listen(port, () => {
    console.log(`Backend rodando em http://localhost:${port}`);
});
