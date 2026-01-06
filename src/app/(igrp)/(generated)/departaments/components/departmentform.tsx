'use client'

/* THIS FILE WAS GENERATED AUTOMATICALLY BY iGRP STUDIO. */
/* DO NOT MODIFY IT BECAUSE IT COULD BE REWRITTEN AT ANY TIME. */

/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable @typescript-eslint/no-explicit-any */

import { use, useState, useEffect, useRef } from 'react';
import { cn, useIGRPMenuNavigation, useIGRPToast } from '@igrp/igrp-framework-react-design-system';
import { IGRPFormHandle } from "@igrp/igrp-framework-react-design-system";
import { z } from "zod"
import { IGRPOptionsProps } from "@igrp/igrp-framework-react-design-system";
import { 
  IGRPForm,
	IGRPInputText,
	IGRPCombobox,
	IGRPTextarea,
	IGRPInputHidden 
} from "@igrp/igrp-framework-react-design-system";
import { createOrUpdateDepartment } from '@/app/(myapp)/hooks/use-departments'
import { useRouter } from "next/navigation"
import { useCombobox } from '@/app/(myapp)/hooks/use-combobox'

export default function Departmentform({ initialData, shouldSubmit, onAfterSubmit, isEditMode } : { initialData?: any, shouldSubmit: boolean, onAfterSubmit: () => void, isEditMode: boolean }) {


  
  const form1 = z.object({
    code: z.string().nonempty(),
    name: z.string().nonempty(),
    active: z.string().optional(),
    description: z.string().optional(),
    id: z.coerce.number().optional()
})

type Form1ZodType = typeof form1;

const initForm1: z.infer<Form1ZodType> = {
    code: ``,
    name: ``,
    active: ``,
    description: ``,
    id: undefined
}


  const formform1Ref = useRef<IGRPFormHandle<Form1ZodType> | null>(null);
  const [form1Data, setForm1Data] = useState<any>(initForm1);
  const [selectactiveOptions, setSelectactiveOptions] = useState<IGRPOptionsProps[]>([]);
  
const { igrpToast } = useIGRPToast()

async function handleSubmitForm (values: z.infer<any>): Promise<void  | undefined> {

  try {
  const data = { ...values, active: values.active === "true"}
  await createOrUpdateDepartment(data);
  igrpToast({
    title: 'Success',
    description: isEditMode
      ? 'Department was updated successfully'
      : 'Department was created successfully',
    type: 'success',
  });
  router.push('/departaments');
} catch (error: any) {
  igrpToast({
    title: 'Erro',
    description: `An error occurred while submitting the form. [${error.message}]`,
    type: 'error',
  });
  console.log(error);
}


}

const router = useRouter();

useEffect(() => {
  if (shouldSubmit) {
    formform1Ref.current?.submit();
    onAfterSubmit?.();
  }
}, [shouldSubmit, onAfterSubmit]);

useEffect(() => {
  if(initialData) {
    setForm1Data({...initialData});
  }
}, [initialData]);

const { data: comboboxData, isLoading: isLoadingCombobox } = useCombobox('yesNo');

useEffect(() => {
  if (isLoadingCombobox) return;
  setSelectactiveOptions(comboboxData?.map((item: any) => ({value: item?.value, label: item?.label,} as IGRPOptionsProps)) || []);
}, [isLoadingCombobox, comboboxData]);



  return (
<div className={ cn('component',)}    >
	<div className={ cn('section',' space-y-6',)}    >
	<IGRPForm
  schema={ form1 }
  validationMode={ `onBlur` }
formRef={ formform1Ref }
  onSubmit={ handleSubmitForm }
  defaultValues={ form1Data }
>
  <>
  <div className={ cn('grid','grid-cols-3 ','md:grid-cols-3 ','lg:grid-cols-3 ',' gap-4',)}    >
	{ isEditMode === false && (<IGRPInputText
  id={ `code` }
  label={ `Code` }
showIcon={ false }
required={ false }
  className={ cn('col-span-1',) }
  
  
>
</IGRPInputText>)}
<IGRPInputText
  id={ `name` }
  label={ `Name` }
showIcon={ false }
required={ false }
  className={ cn('col-span-1',) }
  
  
>
</IGRPInputText>
<IGRPCombobox
  id={ `active` }
  label={ `Active?` }
variant={ `single` }
placeholder={ `Select an option...` }
selectLabel={ `No option found` }
showSearch={ false }
showIcon={ false }
iconName={ `CornerDownRight` }
value={ undefined }
  className={ cn('col-span-1',) }
  onChange={ () => {} }
  options={ selectactiveOptions }
>
</IGRPCombobox></div>
  <IGRPTextarea
  id={ `description` }
  label={ `Description` }
rows={ 3 }
required={ false }
  className={ cn() }
  
  
>
</IGRPTextarea>
  <IGRPInputHidden
  id={ `id` }
  label={ `ID Department` }
required={ false }
value={ undefined }
  className={ cn() }
  
  
>
</IGRPInputHidden>
</>
</IGRPForm></div></div>
  );
}