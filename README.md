# Cauã Monteiro | Lion Solu

Portfólio de estratégia, sites, automações e jornada de vendas. Site estático com fontes e imagens locais, retrato de Cauã e três experiências autorais navegáveis.

## Projetos

- Noma Arquitetura: galeria e briefing de demonstração.
- Atelier Barber: simulação de solicitação de agendamento.
- Brasa Burger: cardápio, sacola e resumo de pedido de demonstração.

As três marcas são fictícias. Os exemplos não representam clientes atendidos nem resultados comerciais e não fazem reservas, cobranças ou pedidos reais.

## Publicação na Netlify

- Diretório publicado: `dist`.
- Comando de build: deixar vazio. Não há dependências de produção.
- `netlify.toml` já define o diretório e cabeçalhos básicos.
- `.netlify/` está no `.gitignore`; configurações locais de conta não devem entrar no Git.
- A publicação manual deve receber apenas os arquivos de `dist`, com `index.html` na raiz do ZIP.
- A conexão Git opcional usa a branch `main`; conferir o resultado do deploy antes de compartilhar o endereço.

## Contato e dados

O briefing do portfólio gera uma mensagem para o WhatsApp comercial. A mensagem é revisada e enviada pelo visitante. Não há formulário enviado automaticamente, coleta de analytics, banco de dados ou integração de CRM ativa neste site. A seção de automações descreve serviços a contratar e implementar.

## Execução local

Abra `dist/index.html` no navegador ou sirva `dist` com um servidor estático. A navegação usa caminhos relativos para preservar as subpáginas em qualquer domínio.

## Créditos

As licenças das fontes estão em `dist/assets/licenses/`. Fotografias de demonstração são ilustrativas e foram preservadas do portfólio original. O retrato pertence ao material fornecido por Cauã.
