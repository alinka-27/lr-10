$(function() {
  $('#btnTask1').click(function() {
    $('#mainTitle').text('Список обновлён!');
    $('#todoList').append('<li>Изучить jQuery</li>');
    $('#todoList li:even').css('background-color', 'white');
    $('#todoList li:odd').css('background-color', 'gray');
  });

  $('#username').blur(function() {
    if ($(this).val().trim() === '') {
      $(this).css('border', '2px solid red');
    } else {
      $(this).css('border', '1px solid #ccc');
    }
  });
  $('#myForm').submit(function(event) {
    event.preventDefault();
    let name = $('#username').val().trim();
    if (name !== '') {
      $('#greetingResult').css('color', 'green').text('Привет, ' + name + '!');
    } else {
      $('#greetingResult').css('color', 'red').text('Ошибка: введите имя!');
    }
  });

});