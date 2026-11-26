let permission=[
    {
        role:'student',
        permission:['canediowntprofile','candeleteownprofile','canupdateownprofile']
    },
     {
        role:'teacher',
        permission:['canediresult','candeleteresult','canupdateresult']
    },
     {
        role:'management',
        permission:['all']
    }
]
module.exports=permission