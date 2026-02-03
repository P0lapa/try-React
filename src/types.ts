
export interface CreatePerson {
  firstName: string;
  lastName: string;
  middleName?: string;
  birthDate: string;
  photo?: File;
}

export interface UpdatePerson extends CreatePerson {
  id: string;
}

export interface PersonDTO {
  id: string;
  firstName: string;
  lastName: string;
  middleName?: string;
  birthDate: string;
  photoPath?: string | null;
}

export interface PersonFormValues {
  id?: string;
  firstName: string;
  lastName: string;
  middleName?: string;
  birthDate: string;
}
