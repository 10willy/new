/**
 * Database utility for CALEX'OPTIC
 * This file provides a mock database implementation for development
 * In production, this would connect to MySQL via Prisma or similar ORM
 */

import { 
  User, 
  Patient, 
  Prospect, 
  Consultation, 
  Prescription, 
  LensOrder, 
  Payment, 
  InsuranceClaim,
  Supplier 
} from '@shared/api';

// Mock database storage
export const mockDatabase = {
  users: [
    {
      id: '1',
      email: 'admin@calexoptic.com',
      firstName: 'Dr',
      lastName: 'CALEX',
      role: 'admin' as const,
      isActive: true,
      createdAt: new Date('2024-01-01'),
      updatedAt: new Date('2024-01-01'),
    },
    {
      id: '2',
      email: 'commercial@calexoptic.com',
      firstName: 'Pierre',
      lastName: 'Laurent',
      role: 'commercial' as const,
      isActive: true,
      createdAt: new Date('2024-01-01'),
      updatedAt: new Date('2024-01-01'),
    },
    {
      id: '3',
      email: 'doctor@calexoptic.com',
      firstName: 'Dr. Marie',
      lastName: 'Bernard',
      role: 'doctor' as const,
      isActive: true,
      createdAt: new Date('2024-01-01'),
      updatedAt: new Date('2024-01-01'),
    }
  ] as User[],

  patients: [
    {
      id: '1',
      firstName: 'Marie',
      lastName: 'Dupont',
      email: 'marie.dupont@email.com',
      phone: '+237 6 91 23 45 67',
      city: 'YAOUNDÉ',
      neighborhood: 'Bastos',
      age: 35,
      isInsured: true,
      createdAt: new Date('2024-01-15'),
      updatedAt: new Date('2024-01-15'),
    },
    {
      id: '2',
      firstName: 'Jean',
      lastName: 'Martin',
      email: 'jean.martin@email.com',
      phone: '+237 6 77 88 99 12',
      city: 'DOUALA',
      neighborhood: 'Akwa',
      age: 42,
      isInsured: false,
      createdAt: new Date('2024-01-16'),
      updatedAt: new Date('2024-01-16'),
    },
    {
      id: '3',
      firstName: 'Sophie',
      lastName: 'Moreau',
      email: 'sophie.moreau@email.com',
      phone: '+237 6 55 44 33 22',
      city: 'BAFOUSSAM',
      neighborhood: 'Centre-ville',
      age: 28,
      isInsured: true,
      createdAt: new Date('2024-01-17'),
      updatedAt: new Date('2024-01-17'),
    }
  ] as Patient[],

  prospects: [
    {
      id: '1',
      clientName: 'Société TechCorp',
      commercialId: '2',
      company: 'TechCorp SARL',
      insurance: 'Mutuelle Générale',
      appointmentDate: new Date('2024-01-25T14:00:00'),
      phone: '+237 6 99 87 65 43',
      observations: 'Entreprise de 50 employés intéressée par un contrat groupe',
      status: 'scheduled' as const,
      createdAt: new Date('2024-01-20'),
      updatedAt: new Date('2024-01-20'),
    },
    {
      id: '2',
      clientName: 'Cabinet d\'Avocat Durand',
      commercialId: '2',
      company: 'Durand & Associés',
      appointmentDate: new Date('2024-01-26T10:30:00'),
      phone: '+237 6 12 34 56 78',
      observations: 'Renouvellement de contrat annuel',
      status: 'scheduled' as const,
      createdAt: new Date('2024-01-21'),
      updatedAt: new Date('2024-01-21'),
    }
  ] as Prospect[],

  consultations: [
    {
      id: '1',
      patientId: '1',
      doctorId: '3',
      date: new Date('2024-01-18T09:30:00'),
      medicalNotes: 'Examen de routine. Vision légèrement dégradée pour la lecture.',
      status: 'completed' as const,
      createdAt: new Date('2024-01-18'),
      updatedAt: new Date('2024-01-18'),
    },
    {
      id: '2',
      patientId: '2',
      doctorId: '3',
      date: new Date('2024-01-22T14:00:00'),
      medicalNotes: 'Première consultation. Myopie légère détectée.',
      status: 'scheduled' as const,
      createdAt: new Date('2024-01-19'),
      updatedAt: new Date('2024-01-19'),
    }
  ] as Consultation[],

  prescriptions: [
    {
      id: '1',
      consultationId: '1',
      rightEye: {
        sphere: -1.25,
        cylinder: -0.50,
        axis: 90,
        addition: 1.00
      },
      leftEye: {
        sphere: -1.50,
        cylinder: -0.25,
        axis: 85,
        addition: 1.00
      },
      frameType: 'Progressive',
      lensType: 'Anti-reflet',
      specialNotes: 'Adaptation progressive recommandée',
      createdAt: new Date('2024-01-18'),
    }
  ] as Prescription[],

  suppliers: [
    {
      id: '1',
      name: 'Essilor France',
      contact: 'Service Commercial',
      email: 'commandes@essilor.fr',
      phone: '+237 6 80 12 34 56',
      address: '147 rue de Paris, 94220 Charenton-le-Pont',
      specialties: ['Verres progressifs', 'Anti-reflet', 'Transitions'],
      isActive: true,
    },
    {
      id: '2',
      name: 'Zeiss Vision Care',
      contact: 'Marie Petit',
      email: 'contact@zeiss.fr',
      phone: '0800654321',
      address: '92 avenue des Champs-Élysées, 75008 Paris',
      specialties: ['Verres haute précision', 'Traitements spéciaux'],
      isActive: true,
    }
  ] as Supplier[],

  lensOrders: [
    {
      id: '1',
      prescriptionId: '1',
      supplierId: '1',
      orderDate: new Date('2024-01-19'),
      expectedDelivery: new Date('2024-01-26'),
      cost: 195000,
      status: 'in_production' as const,
      trackingNumber: 'ESS2024012345',
      notes: 'Commande urgent - patient VIP',
      createdAt: new Date('2024-01-19'),
      updatedAt: new Date('2024-01-21'),
    }
  ] as LensOrder[],

  payments: [
    {
      id: '1',
      patientId: '2',
      amount: 85000,
      amountPaid: 85000,
      remainingAmount: 0,
      type: 'consultation' as const,
      status: 'completed' as const,
      receiptUrl: '/receipts/receipt-001.pdf',
      createdAt: new Date('2024-01-22'),
    },
    {
      id: '2',
      patientId: '1',
      amount: 320000,
      amountPaid: 150000,
      remainingAmount: 170000,
      type: 'glasses' as const,
      status: 'partial' as const,
      createdAt: new Date('2024-01-20'),
    }
  ] as Payment[],

  insuranceClaims: [
    {
      id: '1',
      patientId: '1',
      consultationId: '1',
      proformaUrl: '/proforma/proforma-001.pdf',
      coverageAmount: 210000,
      approvalNumber: 'MG2024-001234',
      status: 'approved' as const,
      createdAt: new Date('2024-01-19'),
      updatedAt: new Date('2024-01-21'),
    }
  ] as InsuranceClaim[],

  exams: [] as any[]
};

// Utility functions for database operations
export const db = {
  // Generic find operations
  findById: <T extends { id: string }>(collection: T[], id: string): T | undefined => {
    return collection.find(item => item.id === id);
  },

  findMany: <T>(collection: T[], filters?: Partial<T>): T[] => {
    if (!filters) return collection;
    
    return collection.filter(item => {
      return Object.entries(filters).every(([key, value]) => {
        return (item as any)[key] === value;
      });
    });
  },

  create: <T extends { id: string }>(collection: T[], data: Omit<T, 'id' | 'createdAt' | 'updatedAt'> & Partial<Pick<T, 'id'>>): T => {
    const newItem = {
      ...data,
      id: data.id || Date.now().toString(),
      createdAt: new Date(),
      updatedAt: new Date(),
    } as any;
    
    collection.push(newItem);
    return newItem;
  },

  update: <T extends { id: string; updatedAt?: Date }>(collection: T[], id: string, data: Partial<T>): T | null => {
    const index = collection.findIndex(item => item.id === id);
    if (index === -1) return null;
    
    collection[index] = {
      ...collection[index],
      ...data,
      updatedAt: new Date(),
    };
    
    return collection[index];
  },

  delete: <T extends { id: string }>(collection: T[], id: string): boolean => {
    const index = collection.findIndex(item => item.id === id);
    if (index === -1) return false;
    
    collection.splice(index, 1);
    return true;
  }
};

// Export specific collections for easy access
export const { users, patients, prospects, consultations, prescriptions, suppliers, lensOrders, payments, insuranceClaims } = mockDatabase;
