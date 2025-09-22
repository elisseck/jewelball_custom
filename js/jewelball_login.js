(function ($, Backdrop) {
      Backdrop.behaviors.jewelballLogin = {
        attach: function (context, settings) {
          $('#edit-submit').after('<a class="button" href="/user/password">Request new password</a>');
        }
      };
})(jQuery, Backdrop);
