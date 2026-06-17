import { useState, useEffect } from 'react';

const DOCTOR_PORTRAITS = [
  'https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=350&h=350&q=80',
  'https://images.unsplash.com/photo-1594824813573-246434de83fb?auto=format&fit=crop&w=350&h=350&q=80',
  'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&w=350&h=350&q=80',
  'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=350&h=350&q=80',
  'https://images.unsplash.com/photo-1614608682850-e0d6ed316d47?auto=format&fit=crop&w=350&h=350&q=80',
  'https://images.unsplash.com/photo-1527613426441-4da17471b66d?auto=format&fit=crop&w=350&h=350&q=80',
  'https://images.unsplash.com/photo-1607990283143-e81e7a2c93ab?auto=format&fit=crop&w=350&h=350&q=80',
  'https://images.unsplash.com/photo-1537368910025-700350fe46c7?auto=format&fit=crop&w=350&h=350&q=80',
  'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=350&h=350&q=80',
  'https://images.unsplash.com/photo-1532938911079-1b06ac7ceec7?auto=format&fit=crop&w=350&h=350&q=80',
];

const SPECIALIZATIONS = [
  'Cardiologist',
  'Dermatologist',
  'Pediatrician',
  'Neurologist',
  'Orthopedic Surgeon',
  'Ophthalmologist',
  'Gastroenterologist',
  'Psychiatrist',
  'Gynecologist',
  'General Physician',
];

export const useFetchDoctors = () => {
  const [doctors, setDoctors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchDoctors = async () => {
    setLoading(true);
    setError('');

    try {
      const response = await fetch('https://jsonplaceholder.typicode.com/users');
      if (!response.ok) {
        throw new Error('Failed to fetch doctors');
      }

      const users = await response.json();
      const doctorList = users.map((user, index) => {
        const specialization = SPECIALIZATIONS[index % SPECIALIZATIONS.length];
        const experience = ((user.id * 3) % 13) + 2;
        const fee = ((user.id * 100) % 700) + 300;
        const available = user.id % 3 !== 0;
        const image = DOCTOR_PORTRAITS[index % DOCTOR_PORTRAITS.length];

        return {
          id: user.id,
          name: user.name.startsWith('Dr.') ? user.name : `Dr. ${user.name}`,
          specialization,
          clinic: user.company.name,
          email: user.email,
          phone: user.phone,
          website: user.website,
          experience,
          fee,
          available,
          image,
          address: {
            city: user.address.city,
            street: user.address.street,
            suite: user.address.suite,
            zipcode: user.address.zipcode,
          },
          companyPhrase: user.company.catchPhrase,
        };
      });

      setDoctors(doctorList);
    } catch (err) {
      console.error(err);
      setError(err.message || 'Something went wrong while fetching doctors.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDoctors();
  }, []);

  return { doctors, setDoctors, loading, error, refetch: fetchDoctors };
};
