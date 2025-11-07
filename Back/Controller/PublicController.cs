using Back.Data;
using Back.Dtos;
using Back.Models;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using System.Text.Json;

namespace Back.Controller
{
    [ApiController]
    [Route("api/admin/settings")]
    [Authorize]
    public class SettingsController : ControllerBase
    {
        private readonly AppDbContext _context;
        private readonly Back.Services.ImageService _imageService;

        public SettingsController(AppDbContext context, Back.Services.ImageService imageService)
        {
            _context = context;
            _imageService = imageService;
        }

        [HttpGet]
        public async Task<ActionResult<BusinessInfoDto>> GetSettings()
        {
            var settings = await _context.SiteSettings.FindAsync(1);
            if (settings == null)
            {
                return NotFound();
            }

            return new BusinessInfoDto
            {
                Name = settings.BusinessName,
                Banner = new BannerDto { Title = settings.BannerTitle, Subtitle = settings.BannerSubtitle, ImageUrl = "" },
                Hours = JsonSerializer.Deserialize<string[]>(settings.HoursJson ?? "[]"),
                Contact = new ContactDto
                {
                    Phone = settings.ContactPhone,
                    Address = settings.ContactAddress,
                    Social = new SocialDto { Instagram = settings.SocialInstagram, Facebook = settings.SocialFacebook }
                }
            };
        }

        [HttpPut]
        public async Task<IActionResult> UpdateSettings([FromForm] UpdateBusinessInfoDto settingsDto)
        {
            var settings = await _context.SiteSettings.FindAsync(1);
            if (settings == null)
            {
                return NotFound();
            }

            settings.BusinessName = settingsDto.Name;
            settings.BannerTitle = settingsDto.BannerTitle;
            settings.BannerSubtitle = settingsDto.BannerSubtitle;

            // Procesar imagen del banner si se proporcionó
            if (settingsDto.BannerImage != null)
            {
                try
                {
                    settings.BannerImage = await _imageService.ProcessImageAsync(settingsDto.BannerImage);
                }
                catch (InvalidOperationException ex)
                {
                    return BadRequest(new { error = ex.Message });
                }
            }

            settings.HoursJson = JsonSerializer.Serialize(settingsDto.Hours ?? Array.Empty<string>());
            settings.ContactPhone = settingsDto.ContactPhone;
            settings.ContactAddress = settingsDto.ContactAddress;
            settings.SocialInstagram = settingsDto.SocialInstagram;
            settings.SocialFacebook = settingsDto.SocialFacebook;

            await _context.SaveChangesAsync();
            return NoContent();
        }
    }
}
