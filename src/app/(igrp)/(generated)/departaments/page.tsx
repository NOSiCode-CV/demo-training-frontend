'use client'

/* THIS FILE WAS GENERATED AUTOMATICALLY BY iGRP STUDIO. */
/* DO NOT MODIFY IT BECAUSE IT COULD BE REWRITTEN AT ANY TIME. */

/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable @typescript-eslint/no-explicit-any */

import { use, useState, useEffect, useRef } from 'react';
import { cn, useIGRPMenuNavigation, useIGRPToast } from '@igrp/igrp-framework-react-design-system';
import { IGRPDataTableFacetedFilterFn , IGRPDataTableDateRangeFilterFn } from "@igrp/igrp-framework-react-design-system";
import { IGRPDataTableHeaderSortToggle, IGRPDataTableHeaderSortDropdown, IGRPDataTableHeaderRowsSelect } from "@igrp/igrp-framework-react-design-system";
import { 
  IGRPPageHeader,
	IGRPButton,
	IGRPStatsCard,
	IGRPInputSearch,
	IGRPDataTable,
	IGRPDataTableCellBadge,
	IGRPDataTableRowAction,
	IGRPDataTableButtonLink,
	IGRPDataTableButtonAlert 
} from "@igrp/igrp-framework-react-design-system";
import { deleteDepartmentById } from '@/app/(myapp)/hooks/use-departments';
import { useDepartments } from '@/app/(myapp)/hooks/use-departments'
import { useRouter } from "next/navigation";


export default function PageDepartamentsComponent() {


  
  type Table1 = {
    id: number;
    code: string;
    name: string;
    active: boolean;
}

  const [statstatsCard1Value, setStatstatsCard1Value] = useState<string | number>(0);
  const [statstatsCard2Value, setStatstatsCard2Value] = useState<string | number>(0);
  const [statstatsCard3Value, setStatstatsCard3Value] = useState<string | number>(0);
  const [contentTabletable1, setContentTabletable1] = useState<Table1[]>([]);
  
  
const [nameFilter, setNameFilter] = useState<string | undefined>(undefined);

const { igrpToast } = useIGRPToast()

const router = useRouter()

function customizeStatus (department: any): any {

    const color = () => {
    if(department.active) {
      return "bg-green-100 text-green-800";
    } else {
      return "bg-red-100 text-red-800";
    }
  };

  return {
    label: department.active ? 'Active' : 'Inactive',
    bgClass: color(),
    textClass: "",
    className: "",
    iconName: "",
  };


}

async function handleDepartmentDeletion (id: string): Promise<void> {

  try {
  await deleteDepartmentById(id);
  igrpToast({
    title: 'Success',
    description: 'Department was deleted successfully',
    type: 'success',
  });
} catch (error: any) {
  igrpToast({
    title: 'Erro',
    description: `An error occurred while deleting the department. [${error.message}]`,
    type: 'error',
  });
}

}

const { data, stats, isLoading } = useDepartments({name: nameFilter});

useEffect(() => {
  if(!data || !data.content || isLoading) return
    setContentTabletable1(
      (data.content || []).map((item: any) => ({
        ...item,
      }))
    )
  setStatstatsCard1Value(stats?.total || 0);
  setStatstatsCard2Value(stats?.active || 0);
  setStatstatsCard3Value(stats?.inactive || 0);
}, [data, isLoading]);


function goTonew (row?: any): void {
  router.push(`/departaments/new`);
}


  return (
<div className={ cn('page','space-y-6',)}    >
	<div className={ cn('section',' space-y-6',)}    >
	<IGRPPageHeader
  id={ `pageHeader1` }
  title={ `Departments` }
  description={ `List of Departments` }
  iconBackButton={ `ArrowLeft` }
  variant={ `h3` }
  
>
  <div className="flex items-center gap-2">
    <IGRPButton
  id={ `button1` }
  variant={ `default` }
size={ `default` }
showIcon={ true }
iconName={ `Plus` }
iconPlacement={ `start` }
  className={ cn('',) }
  onClick={ () => goTonew() }
  
>
  New
</IGRPButton>
</div>
</IGRPPageHeader>

<div className={ cn('grid','grid-cols-3 ','md:grid-cols-3 ','lg:grid-cols-3 ',' gap-4',)}    >
	<IGRPStatsCard
  id={ `statsCard1` }
  cardBorderPosition={ `top` }
cardBorder={ `rounded-xl` }
cardVariant={ `secondary` }
iconBackground={ `none` }
title={ `Total` }
titleSize={ `sm` }
valueSize={ `2xl` }
showIcon={ true }
iconName={ `Box` }
iconSize={ `md` }
iconVariant={ `primary` }
iconPlacement={ `end` }
itemPlacement={ `start` }
  className={ cn('col-span-1',) }
  onClick={ () => {} }
  value={ statstatsCard1Value }
>
</IGRPStatsCard>
<IGRPStatsCard
  id={ `statsCard2` }
  cardBorderPosition={ `top` }
cardBorder={ `rounded-xl` }
cardVariant={ `success` }
iconBackground={ `none` }
title={ `Active` }
titleSize={ `sm` }
valueSize={ `2xl` }
showIcon={ true }
iconName={ `Box` }
iconSize={ `md` }
iconVariant={ `primary` }
iconPlacement={ `end` }
itemPlacement={ `start` }
  className={ cn('col-span-1',) }
  onClick={ () => {} }
  value={ statstatsCard2Value }
>
</IGRPStatsCard>
<IGRPStatsCard
  id={ `statsCard3` }
  cardBorderPosition={ `top` }
cardBorder={ `rounded-xl` }
cardVariant={ `destructive` }
iconBackground={ `none` }
title={ `Inactive` }
titleSize={ `sm` }
valueSize={ `2xl` }
showIcon={ true }
iconName={ `Box` }
iconSize={ `md` }
iconVariant={ `primary` }
iconPlacement={ `end` }
itemPlacement={ `start` }
  className={ cn('col-span-1',) }
  onClick={ () => {} }
  value={ statstatsCard3Value }
>
</IGRPStatsCard></div>
<div className={ cn()}    >
	<IGRPInputSearch
  id={ `inputSearch1` }
  label={ undefined }
showStartIcon={ true }
startIcon={ `Search` }
submitIcon={ `ArrowRight` }
required={ false }
submitButtonLabel={ `Search` }
placeholder={ `Pesquisar departamento` }
  setValueChange={ (value) => setNameFilter(value)
 }
  value={ nameFilter }
>
</IGRPInputSearch>
<IGRPDataTable<Table1, Table1>
  id={ `table1` }
  columns={
    [
        {
          header: 'Code'
,accessorKey: 'code',
          cell: ({ row }) => {
          return row.getValue("code")
          },
          filterFn: IGRPDataTableFacetedFilterFn
        },
        {
          header: 'Name'
,accessorKey: 'name',
          cell: ({ row }) => {
          return row.getValue("name")
          },
          filterFn: IGRPDataTableFacetedFilterFn
        },
        {
          header: 'Status'
,accessorKey: 'active',
          cell: ({ row }) => {
          const rowData = row.original;

const { iconName, bgClass, textClass, label, className } = customizeStatus(rowData);

return <IGRPDataTableCellBadge
  label={ label ?? row.original.active }
  variant={ `soft` }
badgeClassName={ `${bgClass} ${textClass} ${className}` }
>

</IGRPDataTableCellBadge>
          },
          filterFn: IGRPDataTableFacetedFilterFn
        },
        {
          header: 'Actions Column'
,accessorKey: 'tableActionListCell1',
          enableHiding: false,cell: ({ row }) => {
          const rowData = row.original;

return (
<IGRPDataTableRowAction>
  <IGRPDataTableButtonLink
  labelTrigger={ `View` }
  href={ `/departaments/${row.original.id}/view` }
  variant={ `ghost` }
  icon={ `Eye` }
  className={ cn() }
  action={ () => {} }
>
</IGRPDataTableButtonLink>
  <IGRPDataTableButtonLink
  labelTrigger={ `Edit` }
  href={ `/departaments/${row.original.id}/edit` }
  variant={ `ghost` }
  icon={ `Pencil` }
  className={ cn() }
  action={ () => {} }
>
</IGRPDataTableButtonLink>
  <IGRPDataTableButtonAlert
  modalTitle={ `Are you sure?` }
labelTrigger={ `Delete` }
  variant={ `ghost` }
  icon={ `Trash2` }
  variantCancel={ `default` }
  variantConfirm={ `destructive` }
  labelCancel={ `Cancel` }
  labelConfirm={ `Confirm` }
  showCancel={ true }
  showConfirm={ true }
  className={ cn() }
  onClickConfirm={ () => { handleDepartmentDeletion(String(rowData.id)); } }
>
  This action is not reversible
</IGRPDataTableButtonAlert>
</IGRPDataTableRowAction>
);
          },
          filterFn: IGRPDataTableFacetedFilterFn
        },
]
  }
  clientFilters={
    [
    ]
  }
  
  data={ contentTabletable1 }
/></div></div></div>
  );
}
