'use client'

/* THIS FILE WAS GENERATED AUTOMATICALLY BY iGRP STUDIO. */
/* DO NOT MODIFY IT BECAUSE IT COULD BE REWRITTEN AT ANY TIME. */

/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable @typescript-eslint/no-explicit-any */

import { use, useState, useEffect, useRef } from 'react';
import { cn, useIGRPMenuNavigation, useIGRPToast } from '@igrp/igrp-framework-react-design-system';
import DepartmentForm from '@/app/(igrp)/(generated)/departaments/components/departmentform'
import { 
  IGRPPageHeader,
	IGRPButton 
} from "@igrp/igrp-framework-react-design-system";
import { useDepartmentDetails } from '@/app/(myapp)/hooks/use-departments';
import { IGRPLoadingSpinner } from '@igrp/igrp-framework-react-design-system';


export default function PageEditComponent({ params } : { params: Promise<{ id: string }> } ) {

  const { id } = use(params);

  
  
  
const [shouldSubmit, setShouldSubmit] = useState<boolean>(false);

const [departmentForm1InitialData, setDepartmentForm1InitialData] = useState<any>(null);

const { igrpToast } = useIGRPToast()

const {data, isLoading, error} = useDepartmentDetails(id);

useEffect(() => {
  if (isLoading || !data) return;
  setDepartmentForm1InitialData({ ...data, active: String(data.active)});
}, [data, isLoading]);

if (isLoading && !error) {
  return (
    <div className="flex items-center gap2 flex-col">
      <IGRPLoadingSpinner />
      <span> Loading department...</span>
    </div>
  );
}



  return (
<div className={ cn('page','space-y-6',)}    >
	<div className={ cn('section',' space-y-6',)}    >
	<IGRPPageHeader
  id={ `pageHeader1` }
  title={ `Edit Department` }
  iconBackButton={ `ArrowLeft` }
  showBackButton={ true }
  urlBackButton={ `/departaments` }
  variant={ `h3` }
  
>
  <div className="flex items-center gap-2">
    <IGRPButton
  id={ `button1` }
  variant={ `default` }
size={ `default` }
showIcon={ true }
iconName={ `Save` }
  className={ cn() }
  onClick={ () => { setShouldSubmit(true) } }
  
>
  Save
</IGRPButton>
</div>
</IGRPPageHeader>

<DepartmentForm  shouldSubmit={ shouldSubmit } isEditMode={ true } initialData={ departmentForm1InitialData }  onAfterSubmit={ () => { setShouldSubmit(false) } } ></DepartmentForm></div></div>
  );
}
