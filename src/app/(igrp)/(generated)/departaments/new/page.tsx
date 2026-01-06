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


export default function PageNewComponent() {


  
  
  
const [shouldSubmit, setShouldSubmit] = useState<boolean>(false);

const { igrpToast } = useIGRPToast()


  return (
<div className={ cn('page','space-y-6',)}    >
	<div className={ cn('section',' space-y-6',)}    >
	<IGRPPageHeader
  id={ `pageHeader1` }
  title={ `New Department` }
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

<DepartmentForm  shouldSubmit={ shouldSubmit } isEditMode={ false }  onAfterSubmit={ () => { setShouldSubmit(false) } } ></DepartmentForm></div></div>
  );
}
