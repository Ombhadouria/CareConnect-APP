'use client';

import { useState, useMemo, useEffect } from 'react';
import type { Doctor } from '@/lib/types';
import DoctorCard from './DoctorCard';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { doctors as staticDoctors, specializations as staticSpecializations } from '@/lib/doctors';

const DOCTORS_STORAGE_KEY = 'indoreCareDoctors';


export default function DoctorList({ allSpecializations }: { allDoctors: Doctor[], allSpecializations: string[] }) {
  const [selectedSpecialization, setSelectedSpecialization] = useState('All');
  const [allDoctors, setAllDoctors] = useState<Doctor[]>(staticDoctors);

  useEffect(() => {
    const storedDoctors = localStorage.getItem(DOCTORS_STORAGE_KEY);
    if (storedDoctors) {
      try {
        setAllDoctors(JSON.parse(storedDoctors));
      } catch (e) {
        console.error("Failed to parse doctors from storage", e);
        setAllDoctors(staticDoctors);
      }
    }
  }, []);


  const filteredDoctors = useMemo(() => {
    if (selectedSpecialization === 'All') {
      return allDoctors;
    }
    return allDoctors.filter(doctor => doctor.specialization === selectedSpecialization);
  }, [allDoctors, selectedSpecialization]);

  return (
    <div className="space-y-6">
      <div className="flex justify-end">
        <Select value={selectedSpecialization} onValueChange={setSelectedSpecialization}>
          <SelectTrigger className="w-[280px]">
            <SelectValue placeholder="Filter by specialization" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="All">All Specializations</SelectItem>
            {allSpecializations.map(spec => (
              <SelectItem key={spec} value={spec}>{spec}</SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {filteredDoctors.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredDoctors.map(doctor => (
            <DoctorCard key={doctor.id} doctor={doctor} />
          ))}
        </div>
      ) : (
        <div className="text-center py-12">
          <p className="text-muted-foreground">No doctors found for the selected specialization.</p>
        </div>
      )}
    </div>
  );
}