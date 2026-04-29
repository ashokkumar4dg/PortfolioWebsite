import { 
  collection, 
  getDocs, 
  doc, 
  getDoc, 
  setDoc, 
  updateDoc, 
  query, 
  orderBy 
} from 'firebase/firestore';
import { db, OperationType, handleFirestoreError } from '../firebase';

export interface Project {
  id: string;
  title: string;
  description: string;
  image: string;
  link?: string;
  tags: string[];
  type: string;
}

export interface Experience {
  id: string;
  company: string;
  role: string;
  period: string;
  description: string;
}

export interface Education {
  id: string;
  degree: string;
  institution: string;
  period: string;
}

export interface PersonalInfo {
  name: string;
  role: string;
  bio: string;
  photoUrl: string;
  location: string;
  email: string;
  whatsapp: string;
  linkedin: string;
  instagram: string;
  twitter: string;
  behance: string;
  experience: { company: string; role: string; period: string; description: string }[];
  education: { degree: string; institution: string; period: string }[];
  languages: { name: string; level: number }[];
  hobbies: string[];
}

export const portfolioService = {
  async getPersonalInfo(): Promise<PersonalInfo | null> {
    const path = 'config/identity';
    try {
      const snap = await getDoc(doc(db, path));
      return snap.exists() ? snap.data() as PersonalInfo : null;
    } catch (error) {
      handleFirestoreError(error, OperationType.GET, path);
      return null;
    }
  },

  async getProjects(): Promise<Project[]> {
    const path = 'projects';
    try {
      const snap = await getDocs(query(collection(db, path), orderBy('title')));
      return snap.docs.map(d => ({ id: d.id, ...d.data() } as Project));
    } catch (error) {
      handleFirestoreError(error, OperationType.GET, path);
      return [];
    }
  },

  async getExperience(): Promise<Experience[]> {
    const path = 'experience';
    try {
      const snap = await getDocs(collection(db, path));
      return snap.docs.map(d => ({ id: d.id, ...d.data() } as Experience));
    } catch (error) {
      handleFirestoreError(error, OperationType.GET, path);
      return [];
    }
  },

  async updatePersonalInfo(data: Partial<PersonalInfo>) {
    const path = 'config/identity';
    try {
      await setDoc(doc(db, path), data, { merge: true });
    } catch (error) {
      handleFirestoreError(error, OperationType.WRITE, path);
    }
  }
};
