# 📊 Lead Management Dashboard

Ein professionelles Lead-Management Dashboard für Marketing-Agenturen, entwickelt mit React, TypeScript, Tailwind CSS und Recharts.

## Features

✨ **Umfassendes Dashboard**
- Echtzeit-Statistiken (Leads, Konversionsrate, Durchschnittlicher Score)
- Interaktive Charts mit Recharts
- Lead-Quellen-Analyse (Pie Chart)
- 6-Monats-Trend-Visualisierung (Line Chart)

👥 **Lead-Management**
- Vollständige Lead-Tabelle mit Suchfunktion
- Status-Filter (Neu, Kontaktiert, Qualifiziert, Konvertiert)
- Lead-Score-Visualisierung
- Sortier- und Filtermöglichkeiten

🎨 **Modern & Professional**
- Responsive Sidebar Navigation
- Dark-Mode Ready Design
- Professionelle UI mit Tailwind CSS
- Smooth Transitions und Hover-Effekte

📈 **Analytics**
- Lead-Trend-Analyse
- Konversions-Tracking
- Source-Attribution
- Export-Funktionalität

## Tech Stack

- **Frontend**: React 19 + TypeScript
- **Styling**: Tailwind CSS 4
- **Charts**: Recharts
- **Build Tool**: Vite
- **Icons**: Lucide React

## Installation & Setup

```bash
# Dependencies installieren
pnpm install

# Development Server starten (Port 3003)
pnpm dev

# Production Build erstellen
pnpm build

# Build Preview
pnpm preview
```

## Projektstruktur

```
lead-management-dashboard/
├── src/
│   ├── App.tsx          # Hauptkomponente mit Dashboard-Logik
│   ├── main.tsx         # React Entry Point
│   └── index.css        # Globale Styles
├── index.html           # HTML Template
├── vite.config.ts       # Vite Konfiguration
├── tailwind.config.js   # Tailwind Konfiguration
└── package.json         # Dependencies
```

## Verwendung

### Dashboard anpassen

Bearbeite die Mock-Daten in `src/App.tsx`:

```typescript
const mockLeads: Lead[] = [
  { id: 1, name: 'Anna Schmidt', email: 'anna@example.com', ... },
  // ... weitere Leads
];
```

### Charts konfigurieren

Modifiziere `chartData` und `sourceData` für deine Daten:

```typescript
const chartData = [
  { name: 'Jan', leads: 45, conversions: 12, revenue: 4800 },
  // ... weitere Monate
];
```

### Lead-Status anpassen

Erweitere `getStatusColor()` und `getStatusLabel()` für benutzerdefinierte Status:

```typescript
const getStatusColor = (status: string) => {
  switch (status) {
    case 'custom': return 'bg-custom-100 text-custom-800';
    // ...
  }
};
```

## Features im Detail

### Statistik-Karten
- **Gesamt Leads**: Gesamtzahl aller erfassten Leads
- **Konversionsrate**: Prozentsatz konvertierter Leads
- **Durchschn. Score**: Durchschnittlicher Lead-Score
- **Diesen Monat**: Leads aus dem aktuellen Monat

### Charts
- **Line Chart**: Leads und Konversionen über 6 Monate
- **Pie Chart**: Verteilung der Lead-Quellen

### Lead-Tabelle
- Suchfunktion nach Name/Email
- Status-Filter
- Lead-Score mit Visualisierung
- Export-Funktion
- Pagination

### Navigation
- Responsive Sidebar
- Schnelle Navigation zwischen Seiten
- Benutzer-Profil-Zugang
- Benachrichtigungen und Einstellungen

## Datenstruktur

### Lead Interface
```typescript
interface Lead {
  id: number;
  name: string;
  email: string;
  source: string;
  status: 'new' | 'contacted' | 'qualified' | 'converted';
  score: number;
  createdAt: string;
  lastContact: string;
}
```

### Dashboard Stats Interface
```typescript
interface DashboardStats {
  totalLeads: number;
  conversionRate: number;
  avgScore: number;
  thisMonthLeads: number;
}
```

## Customization

### Farben anpassen

Bearbeite `tailwind.config.js`:

```javascript
theme: {
  extend: {
    colors: {
      primary: '#3b82f6',
      secondary: '#8b5cf6',
    }
  }
}
```

### Chart-Farben

Modifiziere `COLORS` Array:

```typescript
const COLORS = ['#3b82f6', '#8b5cf6', '#ec4899', '#f59e0b'];
```

## Performance

- Optimiert für schnelle Ladezeiten
- Lazy Loading für Charts
- Minimale Bundle-Size durch Vite
- Responsive Design für alle Bildschirmgrößen

## Browser-Unterstützung

- Chrome (neueste)
- Firefox (neueste)
- Safari (neueste)
- Edge (neueste)

## Deployment

### Netlify

1. Repository auf GitHub pushen
2. Netlify mit GitHub verbinden
3. Build Command: `pnpm build`
4. Publish Directory: `dist`

### Andere Plattformen

Das Projekt kann auf jeder Plattform deployed werden, die Node.js und npm/pnpm unterstützt:
- Vercel
- GitHub Pages
- Firebase Hosting
- AWS Amplify

## API Integration

Für echte Daten, ersetze die Mock-Daten mit API-Calls:

```typescript
useEffect(() => {
  const fetchLeads = async () => {
    const response = await fetch('/api/leads');
    const data = await response.json();
    setLeads(data);
  };
  fetchLeads();
}, []);
```

## Lizenz

MIT

## Support

Für Fragen oder Probleme, erstelle bitte ein Issue im GitHub Repository.

---

**Entwickelt als Portfolio-Projekt für Web Developer / Funnel Builder Position**

