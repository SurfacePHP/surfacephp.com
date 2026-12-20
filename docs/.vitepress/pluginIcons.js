import {
  Bug, Link, ScanText, Flame, Radar, ShoppingBag, Activity, Film, Play,
  RefreshCw, Key, Inbox, UserCheck, Database, CreditCard, PanelsTopLeft,
  Clock, Fingerprint, Bluetooth, CalendarDays, Camera, ChartColumn, Clipboard,
  Contact, Smartphone, SquareCode, Smile, Files, Download, Vibrate, Locate,
  MapPin, Wifi, Nfc, Bell, KeyRound, Images, Send, ScanLine, FileText, Crop,
  LockKeyhole, Share2, Zap, Mic, Highlighter, Terminal, Volume2, Sigma, Megaphone
} from '@lucide/vue'

export const icons = {
  'crash-reporting': Bug, 'deep-links': Link, 'document-scanner': ScanText,
  firebase: Flame, geofencing: Radar, 'in-app-purchases': ShoppingBag,
  'live-activities': Activity, 'media-pipeline': Film, 'media-player': Play,
  'offline-sync': RefreshCw, passkeys: Key, 'share-target': Inbox,
  'social-auth': UserCheck, sqlite: Database, stripe: CreditCard, widgets: PanelsTopLeft,
  admob: Megaphone,
  'background-tasks': Clock, biometrics: Fingerprint, ble: Bluetooth,
  calendar: CalendarDays, camera: Camera, charts: ChartColumn, clipboard: Clipboard,
  contacts: Contact, device: Smartphone, editor: SquareCode, 'emoji-picker': Smile,
  files: Files, 'force-update': Download, haptics: Vibrate, location: Locate,
  math: Sigma, 'native-maps': MapPin, network: Wifi, nfc: Nfc, notifications: Bell,
  permissions: KeyRound, photos: Images, push: Send, 'qr-scanner': ScanLine,
  'rich-editor': FileText, screenshots: Crop, 'secure-storage': LockKeyhole,
  share: Share2, shortcuts: Zap, speech: Mic, 'syntax-highlight': Highlighter,
  terminal: Terminal, 'text-to-speech': Volume2
}
