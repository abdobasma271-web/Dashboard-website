// new DataTable('');
new DataTable('#example', {
    responsive: true,
    buttons: [
        {
            extend: 'copy',
            text: 'نسخ'
        },
        {
            extend: 'excel',
            text: 'تصدير '
        },

        {
            extend: 'copy',
            text: 'تصدير pdf'
        },


    ],
    layout: {
        topStart: 'buttons'
    }
});

