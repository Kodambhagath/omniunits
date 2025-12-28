
import React from 'react';
import { 
  Type, 
  Lock, 
  Braces, 
  Binary, 
  Hash, 
  RefreshCcw, 
  FileText, 
  QrCode, 
  Code2,
  Film,
  Palette 
} from 'lucide-react';
import { Tool } from './types';

// Lazy load tools
import CaseConverter from './components/tools/CaseConverter';
import PasswordGenerator from './components/tools/PasswordGenerator';
import JSONFormatter from './components/tools/JSONFormatter';
import Base64Tool from './components/tools/Base64Tool';
import WordCounter from './components/tools/WordCounter';
import UnitConverter from './components/tools/UnitConverter';
import QRCodeGen from './components/tools/QRCodeGen';
import HashGenerator from './components/tools/HashGenerator';
import CodeCompiler from './components/tools/CodeCompiler';
import CinematicExperience from './components/tools/CinematicExperience';

export const TOOLS: Tool[] = [
  {
    id: 'cinematic-experience',
    name: 'Cinematic Seasons',
    description: 'An immersive parallax journey through the year. No video, pure code animation.',
    category: 'Visual',
    icon: 'Film',
    component: CinematicExperience
  },
  {
    id: 'code-compiler',
    name: 'Online Compiler',
    description: 'Write and run JavaScript, Python, or HTML/CSS code instantly in your browser.',
    category: 'Developer',
    icon: 'Code2',
    component: CodeCompiler
  },
  {
    id: 'case-converter',
    name: 'Case Converter',
    description: 'Transform text between UPPERCASE, lowercase, Title Case, and more.',
    category: 'Text',
    icon: 'Type',
    component: CaseConverter
  },
  {
    id: 'password-generator',
    name: 'Password Generator',
    description: 'Create cryptographically strong passwords with custom requirements.',
    category: 'Security',
    icon: 'Lock',
    component: PasswordGenerator
  },
  {
    id: 'json-formatter',
    name: 'JSON Formatter',
    description: 'Validate, format, and beautify your JSON data for better readability.',
    category: 'Developer',
    icon: 'Braces',
    component: JSONFormatter
  },
  {
    id: 'base64',
    name: 'Base64 Encoder/Decoder',
    description: 'Encode string data to Base64 format or decode it back to plain text.',
    category: 'Developer',
    icon: 'Binary',
    component: Base64Tool
  },
  {
    id: 'word-counter',
    name: 'Word Counter',
    description: 'Real-time analysis of text including words, characters, and reading time.',
    category: 'Text',
    icon: 'FileText',
    component: WordCounter
  },
  {
    id: 'unit-converter',
    name: 'Unit Converter',
    description: 'Convert between different units for length, weight, temperature, and volume.',
    category: 'Utility',
    icon: 'RefreshCcw',
    component: UnitConverter
  },
  {
    id: 'qr-code-gen',
    name: 'QR Code Generator',
    description: 'Generate high-quality QR codes for URLs, text, or contact information.',
    category: 'Visual',
    icon: 'QrCode',
    component: QRCodeGen
  },
  {
    id: 'hash-generator',
    name: 'Hash Generator',
    description: 'Generate secure SHA-256, SHA-512, and MD5 hashes for any text.',
    category: 'Security',
    icon: 'Hash',
    component: HashGenerator
  }
];

export const CATEGORIES = ['All', 'Visual', 'Developer', 'Text', 'Security', 'Utility'];
