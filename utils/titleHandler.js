module.exports = {
    ConvertTitleToSlug: function (title) {
        if (!title) {
            return '';
        }
        let result = title.toString().toLowerCase();
        result = result.normalize('NFD').replace(/[\u0300-\u036f]/g, '');
        result = result.replace(/[^a-z0-9]+/g, '-');
        result = result.replace(/-+/g, '-').replace(/^-|-$/g, '');
        return result;
    }
}
