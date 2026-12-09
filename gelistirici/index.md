# API ve MCP

Panelde yapılan her iş REST API ile de yapılır; aynı işlemler MCP sunucusu üzerinden yapay zekâ
asistanlarına (Claude vb.) araç olarak açılır. API panelle aynı kuralları ve izinleri kullanır.

- REST API: `https://alanadiniz/api/v1`
- MCP sunucusu: `https://alanadiniz/mcp`
- Bütün uç noktalar, parametreler ve MCP araçları: **[api.turaservis.com](https://api.turaservis.com)**

## Anahtar {#anahtar}

**Profil → API Anahtarları**'ndan oluşturulur: *Yalnız okuma* ya da *Okuma ve yazma*; 30 gün, 90 gün,
1 yıl ya da süresiz. Anahtar, sahibinin izinleriyle çalışır.

```bash
curl https://alanadiniz/api/v1/me \
  -H "Authorization: Bearer 1|tura_..." \
  -H "Accept: application/json"
```

## Yapay zekâ asistanını bağlamak {#mcp}

**Claude Code:**

```bash
claude mcp add --transport http tura-servis https://alanadiniz/mcp \
  --header "Authorization: Bearer 1|tura_..."
```

**Claude Desktop ya da başka bir istemci** (`mcpServers` ayarı):

```json
{
  "mcpServers": {
    "tura-servis": {
      "type": "http",
      "url": "https://alanadiniz/mcp",
      "headers": { "Authorization": "Bearer 1|tura_..." }
    }
  }
}
```

Bağlandıktan sonra asistana "Teslim bekleyen cihazları listele", "SRV-0142'yi Hazır yap" ya da
"Bugünkü yerinde ziyaretlerimi göster" denebilir. Asistan yalnız anahtarın izin verdiği araçları
görür ve geri alınamaz işlemlerden önce onay ister.
