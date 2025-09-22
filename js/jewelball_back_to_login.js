(function ($, Backdrop) {
      Backdrop.behaviors.jewelballBackLogin = {
        attach: function (context, settings) {
          $('#edit-submit').after('<a class="button" href="/user/login">Back to login</a>');
        }
      };
})(jQuery, Backdrop);
