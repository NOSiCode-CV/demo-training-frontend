'use client'

/* THIS FILE WAS GENERATED AUTOMATICALLY BY iGRP STUDIO. */
/* DO NOT MODIFY IT BECAUSE IT COULD BE REWRITTEN AT ANY TIME. */

/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable @typescript-eslint/no-explicit-any */

import { use, useState, useEffect, useRef } from 'react';
import { cn, useIGRPMenuNavigation, useIGRPToast } from '@igrp/igrp-framework-react-design-system';
import { 
  IGRPPageHeader,
	IGRPButton,
	IGRPCardDetails 
} from "@igrp/igrp-framework-react-design-system";
import { useDepartmentDetails } from '@/app/(myapp)/hooks/use-departments';
import { IGRPLoadingSpinner } from '@igrp/igrp-framework-react-design-system';
import {initCardDetails} from '@/app/(myapp)/functions/utils'
import { useRouter } from "next/navigation";


export default function PageViewComponent({ params } : { params: Promise<{ id: string }> } ) {

  const { id } = use(params);

  
  
  
const [cardDetails1Items, setCardDetails1Items] = useState<Array<any>>([]);

const { igrpToast } = useIGRPToast()

const router = useRouter()

const {data, isLoading, error} = useDepartmentDetails(id);

useEffect(() => {
  if (isLoading) return;
  const items = initCardDetails(data || {});
  setCardDetails1Items(items);
}, [data, isLoading]);

if (isLoading && !error) {
  return (
    <div className="flex items-center gap2 flex-col">
      <IGRPLoadingSpinner />
      <span> Loading department...</span>
    </div>
  );
}


function goToedit (row?: any): void {
  router.push(`/departaments/${id}/edit`);
}


  return (
<div className={ cn('page','space-y-6',)}    >
	<div className={ cn('section',' space-y-6',)}    >
	<IGRPPageHeader
  id={ `pageHeader1` }
  title={ `View Department` }
  iconBackButton={ `ArrowLeft` }
  showBackButton={ true }
  urlBackButton={ `/departaments` }
  variant={ `h3` }
  className={ cn() }
  
>
  <div className="flex items-center gap-2">
    <IGRPButton
  id={ `button1` }
  variant={ `default` }
size={ `default` }
showIcon={ true }
iconName={ `Pencil` }
  className={ cn() }
  onClick={ () => goToedit() }
  
>
  Edit
</IGRPButton>
</div>
</IGRPPageHeader>

<IGRPCardDetails
  className={ cn() }
  items={ cardDetails1Items }
/></div></div>
  );
}
